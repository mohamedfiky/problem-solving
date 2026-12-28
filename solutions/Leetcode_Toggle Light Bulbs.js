/*
    Link: https://leetcode.com/problems/toggle-light-bulbs

    Description:

        You are given an array bulbs of integers between 1 and 100.

        There are 100 light bulbs numbered from 1 to 100. All of them are switched off initially.

        For each element bulbs[i] in the array bulbs:

            If the bulbs[i]th light bulb is currently off, switch it on.
            Otherwise, switch it off.

        Return the list of integers denoting the light bulbs that are on in the end, sorted in ascending order. If no bulb is on, return an empty list.

        

    Example 1:

        Input: bulbs = [10,30,20,10]

        Output: [20,30]

        Explanation:

            The bulbs[0] = 10th light bulb is currently off. We switch it on.
            The bulbs[1] = 30th light bulb is currently off. We switch it on.
            The bulbs[2] = 20th light bulb is currently off. We switch it on.
            The bulbs[3] = 10th light bulb is currently on. We switch it off.
            In the end, the 20th and the 30th light bulbs are on.

    Example 2:

        Input: bulbs = [100,100]

        Output: []

        Explanation:

            The bulbs[0] = 100th light bulb is currently off. We switch it on.
            The bulbs[1] = 100th light bulb is currently on. We switch it off.
            In the end, no light bulb is on.

        

    Constraints:

        1 <= bulbs.length <= 100
        1 <= bulbs[i] <= 100


*/


let toggleLightBulbs = function(bulbs) {

    // As all bulbs are switched OFF initially,
    // and for a bulb to become and remain ON it must be on the array in an Odd number (on, off, on, ...)
    // as if it was on the array in Even number it will be OFF again (on, off, on, off, ...).

    let on_bulbs = [];
    for(let i = 0; i < bulbs.length; i++){
        let count = 0;
        for(let s = 0; s < bulbs.length; s++){
            if(bulbs[i] == bulbs[s]){
                count += 1;
            }
        }
        if(count % 2 != 0){
            on_bulbs.push(bulbs[i]);
        }
        count = 0;
    }

    // convert Array to Set to remove duplicates
    let unique_on_bulbs_set = new Set(on_bulbs);

    // convert Set back to Array to sort it
    let unique_on_bulbs_arr = [...unique_on_bulbs_set];

    // sort the Array
    unique_on_bulbs_arr.sort((a, b)=> a - b)

    return unique_on_bulbs_arr;
    
};



/////////////////////////////////////////////////////////

console.log(toggleLightBulbs([10,30,20,30,30,10]));
console.log(toggleLightBulbs([100,100]));
