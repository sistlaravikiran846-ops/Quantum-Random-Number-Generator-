import React, { useState } from 'react';
import { Shield, Lock, Unlock, Key } from 'lucide-react';

function App() {
  const [operation, setOperation] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [inputText, setInputText] = useState('');
  const [shiftValue, setShiftValue] = useState<number>(3);
  const [result, setResult] = useState('');

  const caesarCipher = (text: string, shift: number, isEncrypting: boolean): string => {
    let result = '';
    for (let i = 0; i < text.length; i++) {
      let char = text[i];
      if (/[a-zA-Z]/.test(char)) {
        let charCode = char.charCodeAt(0);
        let base = (char >= 'A' && char <= 'Z') ? 65 : 97;
        let newCharCode = (charCode - base + (isEncrypting ? shift : -shift)) % 26 + base;
        if (newCharCode < base) newCharCode += 26;
        result += String.fromCharCode(newCharCode);
      } else {
        result += char;
      }
    }
    return result;
  };

  const processText = () => {
    if (!inputText.trim()) {
      alert("Please enter some text to process.");
      return;
    }

    if (isNaN(shiftValue) || shiftValue < 1) {
      alert("Please enter a valid shift value (positive integer).");
      return;
    }

    const processedText = caesarCipher(inputText, shiftValue, operation === 'encrypt');
    setResult(processedText);
  };

  const clearAll = () => {
    setInputText('');
    setResult('');
    setShiftValue(3);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 transform transition-all duration-300 hover:scale-[1.02]">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Shield className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Quantum Random Number Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Secure text encryption and decryption
          </p>
        </div>

        {/* Operation Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Operation
          </label>
          <div className="flex space-x-4">
            <button
              onClick={() => setOperation('encrypt')}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                operation === 'encrypt'
                  ? 'bg-green-500 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Lock className="w-5 h-5 mr-2" />
              Encrypt
            </button>
            <button
              onClick={() => setOperation('decrypt')}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                operation === 'decrypt'
                  ? 'bg-red-500 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Unlock className="w-5 h-5 mr-2" />
              Decrypt
            </button>
          </div>
        </div>

        {/* Input Text */}
        <div className="mb-6">
          <label htmlFor="inputText" className="block text-sm font-semibold text-gray-700 mb-2">
            Enter Text
          </label>
          <textarea
            id="inputText"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Enter text to ${operation}...`}
            className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200 resize-none"
            rows={4}
          />
        </div>

        {/* Shift Value */}
        <div className="mb-6">
          <label htmlFor="shiftValue" className="block text-sm font-semibold text-gray-700 mb-2">
            <Key className="w-4 h-4 inline mr-1" />
            Shift Value
          </label>
          <input
            type="number"
            id="shiftValue"
            value={shiftValue}
            onChange={(e) => setShiftValue(parseInt(e.target.value) || 0)}
            min="1"
            max="25"
            className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-200"
          />
          <p className="text-xs text-gray-500 mt-1">
            Choose a number for the Quantum Random Number to shift
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={processText}
            className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            {operation === 'encrypt' ? 'Encrypt Text' : 'Decrypt Text'}
          </button>
          <button
            onClick={clearAll}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all duration-200"
          >
            Clear
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 animate-pulse">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {operation === 'encrypt' ? 'Encrypted' : 'Decrypted'} Result:
            </h3>
            <div className="bg-white p-4 rounded-lg border border-gray-300 font-mono text-lg break-all">
              {result}
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(result)}
              className="mt-3 text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200 transition-colors duration-200"
            >
              Copy to Clipboard
            </button>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2">How it works:</h4>
          <p className="text-blue-700 text-sm">
            The Quantum Random Number Generator shifts each letter in the alphabet by a fixed number of positions. 
            For example, with a shift of 3, 'A' becomes 'D', 'B' becomes 'E', and so on.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;