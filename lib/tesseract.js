'use strict';

/**
 * Module dependencies.
 */
var utils = require('./utils');
var execFile = require('child_process').execFile;
var fs = require('fs');
var tmpdir = require('os').tmpdir(); // let the os take care of removing zombie tmp files
var uuid = require('uuid');
var path = require('path');

var Tesseract = {

  tmpFiles: [],

  /**
   * options default options passed to Tesseract binary
   * @type {Object}
   */
  options: {
    'l': 'eng',
    'psm': 3,
    'config': null,
    'binary': 'tesseract'
  },

  /**
   * outputEncoding
   * @type {String}
   */
  outputEncoding: 'UTF-8',

  /**
   * Runs Tesseract binary with options
   *
   * @param {String} image
   * @param {Object} options to pass to Tesseract binary
   * @param {Function} callback
   */
  process: function(image, options, callback) {

    if (typeof options === 'function') {
      callback = options;
      options = null;
    }

    var defaultOptions = utils.merge({}, Tesseract.options);
    options = utils.merge(defaultOptions, options);

    // generate output file name
    var output = path.resolve(tmpdir, 'node-tesseract-' + uuid.v4());

    // add the tmp file to the list
    Tesseract.tmpFiles.push(output);

    // assemble tesseract command
    var command = [Tesseract.options.binary, image, output];

    if (options.l !== null) {
      command.push('-l')
      command.push(options.l);
    }

    if (options.psm !== null) {
      command.push('--psm')
      command.push(options.psm);
    }

    if (options.config !== null) {
      command.push(options.config);
    }

    var opts = options.env || {};

    // Run the tesseract command
    execFile(command[0], command.slice(1), opts, function(err, stdout, stderr) {
      if (err) {
        // Something went wrong executing the assembled command
        callback(err, null);
        return;
      }

      let extra = {};

      const regex = /OSD:[\s\w\d\(\),.]+: ([\d]+)/;
      if (regex.test(stderr)) {
        let match = regex.exec(stderr);
        let orientation = Number.parseInt(match[1]);
        extra.orientation = orientation;
      }

      // Find one of the three possible extension
      try {
        const file = ['.html', '.hocr', '.txt']
          .map(extension => output + extension)
          .find(candidate => fs.existsSync(candidate));
        
        if (!file) {
          callback(new Error('Tesseract did not produce an output file'), null);
          return;
        }
        
        const readFiles = function(file) {
        fs.readFile(file, Tesseract.outputEncoding, function(err, data) {
          if (err) {
            callback(err, null);
            return;
          }

          var index = Tesseract.tmpFiles.indexOf(output);
          if (~index) Tesseract.tmpFiles.splice(index, 1);

          fs.unlinkSync(file);

          callback(null, data, extra);
        });
        };
        readFiles(file);
      } catch (err) {
        callback(err, null);
      }
    }); // end exec

  }

};

function gc() {
  for (var i = Tesseract.tmpFiles.length - 1; i >= 0; i--) {
    try {
      fs.unlinkSync(Tesseract.tmpFiles[i] + '.txt');
    } catch (err) {}

    var index = Tesseract.tmpFiles.indexOf(Tesseract.tmpFiles[i]);
    if (~index) Tesseract.tmpFiles.splice(index, 1);
  };
}

var version = process.versions.node.split('.').map(function(value) {
  return Number.parseInt(value, 10);
});

if (version[0] === 0 && (version[1] < 9 || version[1] === 9 && version[2] < 5)) {
  process.addListener('uncaughtException', function _uncaughtExceptionThrown(err) {
    gc();
    throw err;
  });
}

// clean up the tmp files
process.addListener('exit', function _exit(code) {
  gc();
});

/**
 * Module exports.
 */
module.exports.process = Tesseract.process;
