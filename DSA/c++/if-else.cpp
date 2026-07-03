#include<bits/stdc++.h>
using  namespace std;
// write a program that takes an input of age
// and print if you are an adult or not

int main (){
    int age;
    cin >> age;
    if (age >= 18) {
        cout << "Adult";
    } else {
        cout << " Not an adult";
    }
    return 0;
}