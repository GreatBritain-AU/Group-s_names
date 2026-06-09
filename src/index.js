'use strict';

let regex = /^(?:F[EDM]|f[edm])20\d{2}(?:-\d+)?$/;

const arrGroups = [
'FE2021-5',
'Fe2020-2',
'FD2021',
'fD2022-1',
'FE2020-3',
'FD2020/2',
'fe2021-3',
'FD2020$5',
'FE2008-52',
'FU2008-3',
'Fm2008-23',
'FM2022-1',
];

for (let i = 0; i < arrGroups.length; i++){
    if(regex.test(arrGroups[i])){
        console.log('Success' + '-' + arrGroups[i]);
    } else {    
    console.log('Error' + '-' + arrGroups[i]);}
}
