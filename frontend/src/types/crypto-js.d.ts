declare module "crypto-js" {
  // Define the structure for CryptoJS.enc
  namespace CryptoJS {
    namespace enc {
      interface Encoder {
        parse(input: string): any;
        stringify(input: any): string;
      }

      const Utf8: Encoder;
      const Base64: Encoder;
    }

    // AES namespace and functions
    namespace AES {
      function encrypt(
        message: string | CryptoJS.lib.WordArray,
        key: string | CryptoJS.lib.WordArray,
        cfg?: {
          iv: CryptoJS.lib.WordArray;
          mode: CryptoJS.mode.Mode;
          padding: CryptoJS.pad.Padding;
        }
      ): CryptoJS.lib.CipherParams;
      function decrypt(
        encryptedMessage: CryptoJS.lib.CipherParams | string,
        key: string | CryptoJS.lib.WordArray,
        cfg?: {
          iv: CryptoJS.lib.WordArray;
          mode: CryptoJS.mode.Mode;
          padding: CryptoJS.pad.Padding;
        }
      ): CryptoJS.lib.WordArray;
    }

    // Declare other namespaces for mode, pad, etc.
    namespace mode {
      const CBC: any; // CBC mode
    }

    namespace pad {
      const Pkcs7: any; // PKCS7 padding
    }

    namespace lib {
      interface WordArray {
        words: number[];
        sigBytes: number;
      }

      interface CipherParams {
        ciphertext: WordArray;
      }
    }
  }

  export = CryptoJS;
  export as namespace CryptoJS;
}
