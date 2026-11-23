/*
    Link: https://www.codewars.com/kata/5782b5ad202c0ef42f0012cb

    Description:

      For encrypting strings this region of chars is given (in this order!):

          all letters (ascending, first all UpperCase, then all LowerCase)
          all digits (ascending)
          the following chars: .,:;-?! '()$%&"

      These are 77 chars! (This region is zero-based.)

      Write two methods:

      function encrypt(text)
      function decrypt(encryptedText)

      Prechecks:

          If the input-string has chars, that are not in the region, throw an Exception(C#, Python) or Error(JavaScript).
          If the input-string is null or empty return exactly this value!

      For building the encrypted string:

          For every second char do a switch of the case.
          For every char take the index from the region. Take the difference from the region-index of the char before (from the input text! Not from the fresh encrypted char before!). (Char2 = Char1-Char2)
          Replace the original char by the char of the difference-value from the region. In this step the first letter of the text is unchanged.
          Replace the first char by the mirror in the given region. ('A' -> '"', 'B' -> '&', ...)

      Simple example:

          Input: "Business"
          Step 1: "BUsInEsS"
          Step 2: "B61kujla"
              B -> U
                  B (1) - U (20) = -19
                  -19 + 77 = 58
                  Region[58] = "6"
              U -> s
                  U (20) - s (44) = -24
                  -24 + 77 = 53
                  Region[53] = "1"
          Step 3: "&61kujla"


*/


function encrypt(text) {

    if(text == null){
        return null;
    }

    if(text.length == 0){
        return text;
    }

    // I know there is some unneccessary arrays but I wanted to keep it as steps to encripting or decripting.
    
    ///////////////////////////

    let region = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J","K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z","a", "b", "c", "d", "e", "f", "g", "h", "i", "j","k", "l", "m", "n", "o", "p", "q",
     "r", "s", "t", "u", "v", "w", "x", "y", "z","0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
      ".", ",", ":", ";", "-", "?", "!", " ", "'", "(", ")", "$", "%", "&", '"']

    let original_text_arr = text.split("");

        for(let i = 0 ; i < original_text_arr.length; i++){
        if(!region.includes(original_text_arr[i])){
            throw new Error("Non accepted char, FUCK OFF");            
        }
    }

/////////////////////////////////////////////////////////


    
    for(let i = 1; i < original_text_arr.length; i += 2){

        // switch the case idiot not make it uppercase, concentrate.
        // original_text_arr[i] = original_text_arr[i].toUpperCase();

        if(region.indexOf(original_text_arr[i]) <= 25){
            original_text_arr[i] = original_text_arr[i].toLowerCase();
        }else{
            original_text_arr[i] = original_text_arr[i].toUpperCase();
        }
    }

    let switchCased_arr = [...original_text_arr];
    let step_2_arr = [switchCased_arr[0]];

    for(let i = 1; i < switchCased_arr.length; i++){
        let changed_char_index = (region.indexOf(original_text_arr[i - 1]) - region.indexOf(switchCased_arr[i]));
        // where the hell in the description it is mentioned to only add the 77 if it is negative ?!!!!!
        // the idiot who created it never mentioned that and even didn't add the 3rd example where 
        // the capital "I" is proceded by the small "s" which will return a positive number that if added to 77 would
        // make the index more than the array length and cause "undefined" holes on the answer?!!!

        if(changed_char_index < 0){
            step_2_arr.push(region[changed_char_index + 77]);
        }else{
            step_2_arr.push(region[changed_char_index]);
        }
        
    }

    let result_arr = [...step_2_arr];
    let reversed_region = region.toReversed();

    let first_char_index = region.indexOf(result_arr[0])
    result_arr[0] = reversed_region[first_char_index];
    
    let encryptedText = result_arr.join("");

    return encryptedText;

}


///////////////////////////////////////


function decrypt(encryptedText) {

    if(encryptedText == null){
        return null;
    }

    if(encryptedText.length == 0){
        return encryptedText;
    }

    let region = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J","K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z","a", "b", "c", "d", "e", "f", "g", "h", "i", "j","k", "l", "m", "n", "o", "p", "q",
     "r", "s", "t", "u", "v", "w", "x", "y", "z","0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
      ".", ",", ":", ";", "-", "?", "!", " ", "'", "(", ")", "$", "%", "&", '"']

    let encrypted_text_arr = encryptedText.split("");

    for(let i = 0 ; i < encrypted_text_arr.length; i++){
        if(!region.includes(encrypted_text_arr[i])){
            throw new Error("Non accepted char, FUCK OFF");            
        }
    }


/////////////////////////////

 let reversed_region = region.toReversed();
    let first_char_index = reversed_region.indexOf(encrypted_text_arr[0])
    encrypted_text_arr[0] = region[first_char_index];
    let decrypt_1_arr = [...encrypted_text_arr];

    let decrypt_2_arr = [...decrypt_1_arr];

    for(let i = 1; i < decrypt_2_arr.length; i++){

        // the next logic I made up by testing to return to original chars.
        
        let old_char_index ;

        if(region.indexOf(decrypt_2_arr[i]) - region.indexOf(decrypt_2_arr[i - 1]) > 0){
            old_char_index = 77 - (region.indexOf(decrypt_2_arr[i]) - region.indexOf(decrypt_2_arr[i - 1]));
        }else{
            old_char_index = -(region.indexOf(decrypt_2_arr[i]) - region.indexOf(decrypt_2_arr[i - 1]));
        }

        decrypt_2_arr[i] = region[old_char_index];
        
    }

        for(let i = 1; i < decrypt_2_arr.length; i += 2){

            if(region.indexOf(decrypt_2_arr[i]) <= 25){
                decrypt_2_arr[i] = decrypt_2_arr[i].toLowerCase();
            }else{
                decrypt_2_arr[i] = decrypt_2_arr[i].toUpperCase();
            }
    }

    let originalCased = [...decrypt_2_arr];
    let decryptedText = originalCased.join("");

 
    return decryptedText;

}
    

  ///////////////////////////////////////////// 

  
  console.log(encrypt(""));  
  console.log(encrypt(null));  
//   console.log(encrypt("Business*"));  // string has chars that are not in the region
  console.log(encrypt("Business"));  // &61kujla 
  console.log(encrypt("Do the kata \"Kobayashi-Maru-Test!\" Endless fun and excitement when finding a solution!"));  

  /////////// 

  console.log(decrypt(""));  
  console.log(decrypt(null));  
  //   console.log(encrypt("&61kujla*"));  // string has chars that are not in the region
  console.log(decrypt("&61kujla"));  //  "Business"
  console.log(decrypt("$-Wy,dM79H'i'o$n0C&I.ZTcMJw5vPlZc Hn!krhlaa:khV mkL;gvtP-S7Rt1Vp2RV:wV9VuhO Iz3dqb.U0w"));  //  "Business"
  console.log(decrypt(encrypt("Do the kata \"Kobayashi-Maru-Test!\" Endless fun and excitement when finding a solution!")))

///////////

  