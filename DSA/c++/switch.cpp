#include <bits/stdc++.h>
using namespace std;

/*
Take the day number and print the corresponding day
for 1 print Monday
for 2 print Tuesday and so on and 7 print sunday
*/
int main(){
    int day;
    cin >> day;

    switch(day){
        case 1:
            cout << "Monday" << endl ;
            break;
        case 2:
            cout << "Tuesday" << endl;
            break;

        case 3:
            cout << "Wednesday" << endl;
            break;

        case 4:
            cout << "Thursday" << endl;
            break;

        case 5:
            cout << "friday" << endl;
            break;

        case 6:
            cout << "saturday" << endl;
            break;

        case 7:
            cout << "sunday" << endl;
            break;

            cout << "check" << endl;

        default: 
            cout << "Invalid number";



    }
    cout << "done";

    return 0;
}