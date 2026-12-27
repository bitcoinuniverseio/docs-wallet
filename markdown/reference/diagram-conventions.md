# Diagram conventions | Universe Wallet

How to draw a diagram for this site so that it reads well on a phone, in dark mode and without colour.

- Universe Wallet 
- Reference 
 
# Diagram conventions

 For people who write these guides.

 

 Rule Why One idea in one drawing A second idea gets its own drawing Draw it 340 wide, class u-dg--phone It fits a phone without scrolling Colour only for warnings It stays noticeable where it matters Say it in words as well It works without seeing colour Use the dg- classes and our colour variables Light and dark both work Draw arrowheads as paths, not as a &#x3C;marker> A marker does not follow the theme Add a &#x3C;title> and a &#x3C;desc> A screen reader tells the point, not the shapes Invent every address and amount Nothing comes from a real wallet 

 Screens of the wallet are welcome. They show sample data and say so.

 
## Add one
 Section titled “Add one” 

 

- Put the component in src/components/diagrams/ . 

- Wrap it in Diagram , with a title and a caption. 

- Run npm run check:diagrams and npm run check:copy . 

 
## See them in use
 Section titled “See them in use” 

 

- How coins and change work 

- Backup and recovery 

 Edit page Last updated: Dec 27, 2026 

 Previous Glossary Next Integrating with the wallet 
 
## Where this page comes from
 Owning repository bitcoinuniverseio/docs-wallet 
 Source path src/components/diagrams 
 Applicable release Universe Wallet 2.0.25 
 Lifecycle Experimental 
 Last verified 2026-12-27 
 
- Edit this page on GitHub 
- Bitcoin Universe documentation portal 
- Report a documentation error
