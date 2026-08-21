Ok gang i was having some problem while using navigation in next so made this repo while learning myself...

After some deep diving i found out that next has two methods of using router feature:

The next/router (U are low-key cooked if you use this), it is for older next application 

The next/navigation (ts is the current one that we will use)

The concpet goes something like if you have Pages format of next app then use next/router and if app type app then go for next/navigation. (latest version of next are app type).

## What's with the god damn naming convention man!!
Wait lemme figure it out then will explain you guys 

Ok so it's routing system is a bit weird but lemme explain 
=> SO the first thing is in which ever folder you importing useRouter from 'next/navigate' u have to write 'use client' at the top (i seriously dk y ??)

Go to main page.tsx read that 

The speical thing about this navigation is that it uses folders name to navgate within the files 

We don't have to import the files like './dashboard/page.tsx'
but we do have to add export default to the function in './dashboard/page.tsx'

and also the main function name inside the './dashboard/page.tsx'
can be anything it doesn't matter 
As i told u it works on folder sturcture names