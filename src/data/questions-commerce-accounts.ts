/**
 * ORIGINAL JAMB-STYLE PRACTICE QUESTIONS (added Dec 2026) for Commerce and Principles of Accounts.
 * Written for this app in the UTME format, following the UTME syllabus. They are NOT official past questions and carry no year.
 * Row format: [topic, subtopic, difficulty, question, A, B, C, D, answer, explanation]
 */
import type { Row } from './questions-handwritten';

type Outline = [section: string, topics: [topic: string, subtopics: string[]][]][];

export const COMMERCE_OUTLINE: Outline = [
  ['Introduction to Commerce and Occupation', [
    ['Introduction to Commerce', ['Meaning and scope', 'Branches of commerce']],
    ['Occupation', ['Meaning and importance', 'Types of occupation', 'Factors determining choice of occupation']],
  ]],
  ['Production', [
    ['Production', ['Factors of production', 'Division of labour and specialisation', 'Types of production']],
  ]],
  ['Trade', [
    ['Home Trade', ['Meaning and branches of trade', 'Channels of distribution']],
    ['Retail Trade', ['Functions of the retailer', 'Types of retail outlets', 'Trends in retailing']],
    ['Wholesale Trade', ['Functions of the wholesaler', 'Elimination of the wholesaler']],
    ['Foreign Trade', ['Basic issues in foreign trade', 'Balance of trade and balance of payments', 'Procedures and documents']],
  ]],
  ['Purchase and Sale of Goods', [
    ['Purchase and Sale of Goods', ['Procedure and documents', 'Terms of trade', 'Means of payment']],
  ]],
  ['Aids to Trade', [
    ['Banking', ['Types of banks', 'Services of commercial banks', 'Central bank functions']],
    ['Insurance', ['Principles of insurance', 'Types of insurance']],
    ['Transportation', ['Modes of transport']],
    ['Communication', ['Postal and telecommunication services']],
    ['Warehousing', ['Types and functions of warehouses']],
    ['Advertising', ['Types and media of advertising']],
  ]],
  ['Business Units and Financing', [
    ['Business Units', ['Sole proprietorship', 'Partnership', 'Limited liability companies', 'Cooperative societies', 'Public enterprises', 'Mergers and combinations']],
    ['Financing Business', ['Sources of finance', 'Types of capital', 'Capital calculations']],
    ['Stock Exchange', ['Functions of the stock exchange', 'Securities and dealers']],
  ]],
  ['Business Management', [
    ['Business Management', ['Functions of management', 'Principles of organisation']],
  ]],
  ['Consumerism and Marketing', [
    ['Consumerism', ['Consumer rights and protection']],
    ['Marketing', ['Marketing concept and functions', 'Marketing mix']],
  ]],
  ['Legal Aspects of Business', [
    ['Legal Aspects of Business', ['Contract', 'Agency', 'Sale of goods and hire purchase', 'Government regulation of business']],
  ]],
  ['Information Technology', [
    ['Information Technology', ['Computers and ICT in business', 'E-commerce']],
  ]],
  ['Business Environment', [
    ['Business Environment and Social Responsibility', ['Types of business environment', 'Social responsibility']],
  ]],
];

export const COMMERCE_ROWS: Row[] = [
  ['Introduction to Commerce', 'Meaning and scope', 'e', 'Commerce is best defined as', 'the extraction of raw materials from the earth', 'all activities involved in the distribution of goods and services from producers to consumers', 'the conversion of raw materials into finished goods', 'the buying and selling of shares only', 'B', 'Commerce covers trade and the aids to trade that move goods and services from producers to final consumers.'],
  ['Introduction to Commerce', 'Branches of commerce', 'e', 'Which of the following is NOT an aid to trade?', 'Banking', 'Insurance', 'Manufacturing', 'Warehousing', 'C', 'Manufacturing is part of industry (secondary production); banking, insurance and warehousing are aids to trade.'],
  ['Occupation', 'Types of occupation', 'e', 'A doctor treating patients in a hospital is engaged in', 'extractive occupation', 'constructive occupation', 'manufacturing occupation', 'direct services', 'D', 'Direct services are personal services rendered directly to individuals, such as those of doctors, lawyers and teachers.'],
  ['Occupation', 'Types of occupation', 'm', 'Fishing and mining are examples of', 'constructive industries', 'extractive industries', 'manufacturing industries', 'commercial occupations', 'B', 'Extractive industries take natural resources from the land, sea or underground, as in fishing, mining and farming.'],
  ['Production', 'Factors of production', 'e', 'The reward for land as a factor of production is', 'wages', 'interest', 'rent', 'profit', 'C', 'Land earns rent, labour earns wages, capital earns interest and the entrepreneur earns profit.'],
  ['Production', 'Division of labour and specialisation', 'm', 'Which of the following is a disadvantage of division of labour?', 'increased output', 'saving of time', 'development of skill', 'monotony of work', 'D', 'Doing the same small task over and over makes work boring (monotonous); the other options are advantages.'],
  ['Production', 'Types of production', 'm', 'A tailor who sews cloth into garments is engaged in', 'primary production', 'secondary production', 'tertiary production', 'extractive production', 'B', 'Secondary production changes raw or semi-finished materials into finished goods, as a tailor turns cloth into clothes.'],
  ['Home Trade', 'Channels of distribution', 'm', 'The traditional channel of distribution of goods is', 'manufacturer → consumer', 'retailer → wholesaler → consumer', 'manufacturer → wholesaler → retailer → consumer', 'manufacturer → retailer → wholesaler → consumer', 'C', 'In the traditional channel, goods pass from the manufacturer to the wholesaler, then to the retailer and finally to the consumer.'],
  ['Retail Trade', 'Trends in retailing', 'h', 'Self-service as a modern method of retailing mainly involves', 'employing more sales attendants to serve each customer', 'customers picking goods from open shelves and paying at a checkout', 'sending goods by post to customers who order from a catalogue', 'selling goods only on credit', 'B', 'In self-service shops customers select goods themselves and pay at a checkout point, which reduces the need for sales staff.'],
  ['Wholesale Trade', 'Functions of the wholesaler', 'e', 'Which of the following is a service of the wholesaler to the manufacturer?', 'selling in very small units to consumers', 'buying goods in large quantities', 'providing after-sales service to final consumers', 'hawking goods on the street', 'B', 'By buying in bulk, the wholesaler relieves the manufacturer of storage and gives quick returns on capital.'],
  ['Wholesale Trade', 'Elimination of the wholesaler', 'h', 'The wholesaler is most likely to be eliminated when', 'goods are perishable and produced by many small farmers', 'retailers have little capital and need credit', 'goods are produced long before they are demanded', 'manufacturers open their own retail outlets', 'D', 'When manufacturers sell through their own shops they deal directly with consumers and bypass the wholesaler; the other cases make the wholesaler more necessary.'],
  ['Foreign Trade', 'Balance of trade and balance of payments', 'm', 'The difference between the value of a country\'s visible exports and visible imports is the', 'balance of trade', 'balance of payments', 'terms of trade', 'capital account', 'A', 'The balance of trade compares visible (goods) exports with visible imports only; the balance of payments covers all international transactions.'],
  ['Foreign Trade', 'Basic issues in foreign trade', 'h', 'Entrepôt trade refers to', 'trade between two states of the same country', 'the exchange of goods for goods without money', 'importing goods in order to re-export them', 'selling goods abroad below their cost of production', 'C', 'Entrepôt trade is importing goods and re-exporting them, often after storage, sorting or repacking.'],
  ['Foreign Trade', 'Procedures and documents', 'm', 'In foreign trade, an indent is', 'a certificate showing the country where goods were made', 'a document permitting goods to leave the port', 'an insurance document for goods at sea', 'an order sent by an importer to an agent abroad to buy goods', 'D', 'An indent is an order from an importer to an overseas buying agent (indent house) to purchase goods on the importer\'s behalf.'],
  ['Purchase and Sale of Goods', 'Procedure and documents', 'e', 'The document a buyer sends to a seller asking for the price and terms of goods is a', 'letter of inquiry', 'invoice', 'credit note', 'receipt', 'A', 'A letter of inquiry is the first document in the buying process and asks for prices, terms and availability.'],
  ['Purchase and Sale of Goods', 'Terms of trade', 'm', 'When goods are quoted "C.I.F.", the price covers', 'cost, insurance and freight to the port of destination', 'cost of the goods only', 'cost of the goods up to the side of the ship', 'cost of the goods and loading on board ship only', 'A', 'C.I.F. means cost, insurance and freight: the seller pays for the goods, their insurance and carriage to the named port of destination.'],
  ['Banking', 'Central bank functions', 'e', 'The bank that acts as banker to the government and to other banks in Nigeria is', 'a commercial bank', 'a microfinance bank', 'a merchant bank', 'the Central Bank of Nigeria', 'D', 'The Central Bank of Nigeria is the banker to the Federal Government and to the commercial banks.'],
  ['Banking', 'Services of commercial banks', 'm', 'A cheque with two parallel lines drawn across its face', 'can be cashed over the counter by anyone', 'can only be paid into a bank account', 'can only be used outside Nigeria', 'can only be drawn by a company', 'B', 'A crossed cheque cannot be cashed over the counter; it must be paid into a bank account, which makes it safer.'],
  ['Banking', 'Central bank functions', 'h', 'Which of the following is a function of the Central Bank but NOT of a commercial bank?', 'issuing currency notes and coins', 'accepting deposits from the public', 'granting loans to individual customers', 'keeping valuables in safe custody for customers', 'A', 'Only the Central Bank issues the national currency; commercial banks take deposits, lend and keep valuables for customers.'],
  ['Insurance', 'Principles of insurance', 'm', 'The principle of insurance which requires the insured to disclose all material facts is', 'indemnity', 'subrogation', 'contribution', 'utmost good faith (uberrimae fidei)', 'D', 'Under utmost good faith both parties must disclose every material fact; failure to do so can make the policy void.'],
  ['Insurance', 'Principles of insurance', 'h', 'The principle by which an insurer, after paying a claim, takes over the rights of the insured against a third party is', 'proximate cause', 'subrogation', 'insurable interest', 'contribution', 'B', 'Subrogation passes the insured\'s rights against a third party to the insurer once the insurer has paid the claim.'],
  ['Transportation', 'Modes of transport', 'e', 'The most suitable means of moving large quantities of crude oil continuously over land is by', 'air', 'pipeline', 'motorcycle', 'canoe', 'B', 'Pipelines carry liquids and gases such as crude oil in bulk, continuously and cheaply over long distances.'],
  ['Communication', 'Postal and telecommunication services', 'm', 'The postal service which gives the sender proof of posting and delivery, with compensation for loss, is', 'poste restante', 'franking', 'registered post', 'private mail bag', 'C', 'Registered post gives the sender a receipt and proof of delivery, and compensation is paid if the item is lost.'],
  ['Warehousing', 'Types and functions of warehouses', 'm', 'A bonded warehouse is used to store', 'goods produced by farmers for local markets', 'office files of a company', 'goods already delivered to consumers', 'imported goods on which customs duty has not been paid', 'D', 'Bonded warehouses hold dutiable imported goods until the importer pays the customs duty.'],
  ['Advertising', 'Types and media of advertising', 'e', 'Advertising that aims to win customers from rival firms by showing that a brand is better than others is', 'competitive advertising', 'informative advertising', 'institutional advertising', 'classified advertising', 'A', 'Competitive (persuasive) advertising tries to draw buyers away from rival brands.'],
  ['Business Units', 'Sole proprietorship', 'e', 'A major disadvantage of a sole proprietorship is', 'unlimited liability', 'quick decision making', 'personal contact with customers', 'the owner keeps all the profit', 'A', 'The sole trader is personally liable for all business debts, so private property can be taken to pay them.'],
  ['Business Units', 'Limited liability companies', 'm', 'The document that regulates the internal management of a company is the', 'Memorandum of Association', 'Prospectus', 'Articles of Association', 'Certificate of Incorporation', 'C', 'The Articles of Association contain the internal rules of the company, such as the powers of directors and the conduct of meetings.'],
  ['Business Units', 'Partnership', 'm', 'A partner who contributes capital but takes no part in the management of the business is a', 'nominal partner', 'general partner', 'active partner', 'sleeping partner', 'D', 'A sleeping (dormant) partner provides capital and shares profit but does not take part in running the business.'],
  ['Business Units', 'Public enterprises', 'm', 'Privatisation means', 'government taking over privately owned companies', 'transfer of ownership of public enterprises to private individuals or firms', 'merging two public corporations into one', 'selling goods only to government agencies', 'B', 'Privatisation transfers ownership of government enterprises, wholly or partly, to private investors.'],
  ['Business Units', 'Mergers and combinations', 'h', 'When a firm that weaves cloth combines with a firm that makes garments from that cloth, the combination is', 'horizontal integration', 'lateral integration', 'vertical integration', 'a conglomerate', 'C', 'Vertical integration joins firms at different stages of producing the same product.'],
  ['Financing Business', 'Capital calculations', 'h', 'A business has current assets of ₦850,000 and current liabilities of ₦320,000. Its working capital is', '₦320,000', '₦1,170,000', '₦2.66', '₦530,000', 'D', 'Working capital = current assets − current liabilities = ₦850,000 − ₦320,000 = ₦530,000.'],
  ['Financing Business', 'Sources of finance', 'm', 'Which of the following is a long-term source of finance for a public limited company?', 'issue of debentures', 'bank overdraft', 'trade credit', 'accrued expenses', 'A', 'Debentures are long-term loans to a company; overdrafts, trade credit and accrued expenses are short-term sources.'],
  ['Stock Exchange', 'Functions of the stock exchange', 'e', 'One function of the stock exchange is to', 'issue currency notes', 'insure goods against fire', 'provide a market for buying and selling existing securities', 'fix the prices of consumer goods', 'C', 'The stock exchange is a market where existing shares and other securities are bought and sold.'],
  ['Stock Exchange', 'Securities and dealers', 'm', 'A speculator who applies for new shares hoping to sell them at a profit as soon as dealing starts is a', 'bull', 'bear', 'stag', 'lame duck', 'C', 'A stag buys new issues to sell quickly at a profit; a bull expects prices to rise and a bear expects them to fall.'],
  ['Consumerism', 'Consumer rights and protection', 'e', 'The Nigerian government agency responsible for setting and enforcing product standards is the', 'Nigerian Ports Authority', 'Independent National Electoral Commission', 'Nigeria Police Force', 'Standards Organisation of Nigeria (SON)', 'D', 'SON sets and enforces quality standards for products made in or imported into Nigeria.'],
  ['Marketing', 'Marketing mix', 'e', 'The four elements of the marketing mix are', 'land, labour, capital and entrepreneur', 'planning, organising, directing and controlling', 'product, price, place and promotion', 'buying, selling, transport and storage', 'C', 'The marketing mix (the 4Ps) is product, price, place and promotion.'],
  ['Marketing', 'Marketing concept and functions', 'h', 'Market segmentation means', 'selling goods in an open market square', 'charging one price to all buyers', 'combining small markets into one large market', 'dividing a market into groups of buyers with similar needs or characteristics', 'D', 'Segmentation splits a market into groups (by age, income, location and so on) so that each can be targeted with a suitable marketing mix.'],
  ['Legal Aspects of Business', 'Contract', 'm', 'Which of the following is NOT an essential element of a valid contract?', 'offer and acceptance', 'a written document in every case', 'consideration', 'capacity to contract', 'B', 'Many valid contracts are oral; offer and acceptance, consideration and capacity are essential elements.'],
  ['Legal Aspects of Business', 'Agency', 'h', 'An agent who, for an extra commission, guarantees that the buyers introduced to the principal will pay is a', 'broker', 'auctioneer', 'del credere agent', 'factor', 'C', 'A del credere agent receives an extra (del credere) commission for guaranteeing payment by the buyers introduced.'],
  ['Legal Aspects of Business', 'Sale of goods and hire purchase', 'm', 'Under a hire purchase agreement, ownership of the goods passes to the hirer', 'when the agreement is signed', 'when the first instalment is paid', 'as soon as the goods are delivered', 'when the last instalment is paid', 'D', 'The seller remains the owner until the final instalment is paid, although the hirer uses the goods from the start.'],
  ['Business Management', 'Functions of management', 'e', 'Setting objectives and deciding in advance how to achieve them is the management function of', 'planning', 'controlling', 'staffing', 'directing', 'A', 'Planning decides in advance what is to be done, how, when and by whom.'],
  ['Information Technology', 'E-commerce', 'e', 'The buying and selling of goods and services over the internet is called', 'e-commerce', 'barter', 'hire purchase', 'entrepôt trade', 'A', 'E-commerce (electronic commerce) is trade carried out over the internet and other electronic networks.'],
  ['Information Technology', 'Computers and ICT in business', 'e', 'Which of the following is an input device of a computer?', 'printer', 'monitor', 'speaker', 'keyboard', 'D', 'A keyboard enters data into the computer; printers, monitors and speakers are output devices.'],
  ['Business Environment and Social Responsibility', 'Types of business environment', 'm', 'Which of the following is part of the internal environment of a business?', 'government policies', 'competitors', 'the firm\'s employees and management', 'the rate of inflation in the economy', 'C', 'The internal environment consists of factors within the firm, such as its staff, management and resources; the others are external.'],
  ['Business Environment and Social Responsibility', 'Social responsibility', 'm', 'A company that builds a borehole for its host community is demonstrating', 'social responsibility', 'sales promotion', 'vertical integration', 'dumping', 'A', 'Social responsibility is the duty of a business to contribute to the welfare of society, including its host community.'],
];

export const ACCOUNTS_OUTLINE: Outline = [
  ['Nature and Principles of Accounting', [
    ['Nature and Significance of Accounting', ['Meaning and purpose', 'Users of accounting information']],
    ['Accounting Concepts and Conventions', ['Concepts', 'Conventions']],
  ]],
  ['Source Documents and Books of Original Entry', [
    ['Source Documents', ['Types of source documents']],
    ['Books of Original Entry', ['Day books and journal']],
  ]],
  ['Double Entry and the Ledger', [
    ['Ledger and Double Entry', ['Principles of double entry', 'Classification of ledgers']],
  ]],
  ['Cash Book and Bank Reconciliation', [
    ['Cash Book', ['Two- and three-column cash book', 'Petty cash book']],
    ['Bank Reconciliation Statement', ['Causes of discrepancies', 'Adjusted cash book balance']],
  ]],
  ['Trial Balance and Errors', [
    ['Trial Balance', ['Purpose and limitations']],
    ['Correction of Errors and Suspense Account', ['Types of errors', 'Suspense account']],
  ]],
  ['Final Accounts of Sole Traders', [
    ['Final Accounts of Sole Traders', ['Trading account', 'Profit and loss account', 'Balance sheet']],
    ['Adjustments in Final Accounts', ['Accruals and prepayments', 'Depreciation', 'Bad debts and provision for doubtful debts']],
    ['Stock Valuation', ['Methods of stock valuation']],
  ]],
  ['Control Accounts and Incomplete Records', [
    ['Control Accounts', ['Sales ledger control', 'Purchases ledger control']],
    ['Incomplete Records', ['Statement of affairs', 'Mark-up and margin']],
  ]],
  ['Partnership Accounts', [
    ['Partnership Accounts', ['Appropriation account', 'Goodwill and admission']],
  ]],
  ['Company Accounts', [
    ['Company Accounts', ['Shares and debentures', 'Published accounts']],
  ]],
  ['Not-for-Profit Organisations', [
    ['Accounts of Not-for-Profit Organisations', ['Receipts and payments account', 'Income and expenditure account', 'Subscriptions']],
  ]],
  ['Manufacturing Accounts', [
    ['Manufacturing Accounts', ['Prime cost and cost of production']],
  ]],
  ['Departmental and Branch Accounts', [
    ['Departmental Accounts', ['Allocation of expenses']],
    ['Branch Accounts', ['Branch accounting methods']],
  ]],
  ['Public Sector Accounting', [
    ['Public Sector Accounting', ['Sources of government revenue', 'Consolidated Revenue Fund and controls']],
  ]],
  ['Interpretation of Accounts', [
    ['Interpretation of Accounts', ['Liquidity ratios', 'Profitability ratios', 'Activity ratios']],
  ]],
];

export const ACCOUNTS_ROWS: Row[] = [
  ['Nature and Significance of Accounting', 'Meaning and purpose', 'e', 'The main purpose of bookkeeping is to', 'fix the selling prices of goods', 'advertise the products of the business', 'record business transactions in a systematic way', 'calculate the income tax of employees only', 'C', 'Bookkeeping is the systematic recording of financial transactions so that accounts can be prepared from them.'],
  ['Accounting Concepts and Conventions', 'Concepts', 'm', 'The concept which treats a business as separate from its owner is the', 'going concern concept', 'business entity concept', 'money measurement concept', 'realisation concept', 'B', 'Under the business entity concept, the owner\'s private transactions are kept apart from those of the business.'],
  ['Source Documents', 'Types of source documents', 'e', 'The source document for entries in the sales day book is the', 'sales invoice issued to customers', 'cheque counterfoil', 'petty cash voucher', 'receipt issued for cash sales', 'A', 'Credit sales are recorded in the sales day book from copies of the invoices sent to customers.'],
  ['Books of Original Entry', 'Day books and journal', 'e', 'Credit purchases of goods for resale are first recorded in the', 'sales day book', 'cash book', 'general journal', 'purchases day book', 'D', 'The purchases day book records credit purchases of goods meant for resale.'],
  ['Books of Original Entry', 'Day books and journal', 'm', 'The purchase of a motor vehicle on credit for use in the business is first recorded in the', 'purchases day book', 'journal proper (general journal)', 'sales day book', 'petty cash book', 'B', 'The purchases day book is only for goods bought for resale; a credit purchase of a fixed asset goes through the journal proper.'],
  ['Ledger and Double Entry', 'Principles of double entry', 'e', 'In double entry bookkeeping, an increase in an asset is recorded on the', 'credit side of the asset account', 'debit side of the capital account', 'debit side of the asset account', 'credit side of the capital account', 'C', 'Assets increase on the debit side and decrease on the credit side of their accounts.'],
  ['Ledger and Double Entry', 'Principles of double entry', 'm', 'A business pays rent of ₦50,000 by cheque. The double entry is', 'debit bank, credit rent', 'debit rent, credit cash', 'debit capital, credit bank', 'debit rent, credit bank', 'D', 'Rent is an expense, so it is debited; payment by cheque reduces the bank balance, so bank is credited.'],
  ['Cash Book', 'Two- and three-column cash book', 'm', 'In a three-column cash book, discount allowed is recorded in the discount column on the', 'debit side', 'credit side', 'either side, depending on the amount', 'neither side, as it is never entered in the cash book', 'A', 'Discount allowed goes in the discount column on the debit (receipts) side, beside the amount received from the debtor.'],
  ['Cash Book', 'Petty cash book', 'm', 'Under the imprest system, the petty cashier starts each week with ₦20,000. If ₦13,450 was spent during the week, the amount needed to restore the imprest is', '₦6,550', '₦20,000', '₦13,450', '₦33,450', 'C', 'The reimbursement equals the amount spent, ₦13,450. Check: balance left = ₦20,000 − ₦13,450 = ₦6,550, and ₦6,550 + ₦13,450 = ₦20,000.'],
  ['Bank Reconciliation Statement', 'Causes of discrepancies', 'e', 'Cheques issued by a business but not yet presented to its bank for payment are called', 'dishonoured cheques', 'unpresented cheques', 'uncredited cheques', 'stale cheques', 'B', 'Unpresented cheques have been entered in the cash book but have not yet been paid by the bank.'],
  ['Bank Reconciliation Statement', 'Adjusted cash book balance', 'h', 'A cash book shows a debit balance of ₦145,000. The bank statement shows bank charges of ₦3,500 and a direct credit from a customer of ₦22,000, neither yet entered in the cash book. The adjusted cash book balance is', '₦119,500', '₦170,500', '₦163,500', '₦126,500', 'C', 'Adjusted balance = ₦145,000 + ₦22,000 − ₦3,500 = ₦163,500. Check: ₦167,000 − ₦3,500 = ₦163,500.'],
  ['Trial Balance', 'Purpose and limitations', 'e', 'A trial balance is prepared mainly to', 'check the arithmetical accuracy of the ledger postings', 'show the net profit for the year', 'record transactions for the first time', 'show the market value of the business', 'A', 'A trial balance lists the ledger balances to check that total debits equal total credits.'],
  ['Correction of Errors and Suspense Account', 'Types of errors', 'm', 'An error in which a transaction is completely left out of the books is an error of', 'commission', 'principle', 'omission', 'original entry', 'C', 'An error of omission occurs when a transaction is not recorded at all, so both the debit and the credit are missing.'],
  ['Correction of Errors and Suspense Account', 'Types of errors', 'h', 'Which of the following errors will NOT be revealed by a trial balance?', 'an amount entered on the debit side of one account only', 'an error of commission', 'an error in adding up the sales account', 'a debit balance listed in the credit column of the trial balance', 'B', 'An error of commission posts the correct amount to the wrong account of the same class, so debits still equal credits; the other errors make the totals disagree.'],
  ['Correction of Errors and Suspense Account', 'Suspense account', 'm', 'A trial balance has a debit total of ₦412,000 and a credit total of ₦398,500. To make it agree, the suspense account will show', 'a debit balance of ₦13,500', 'a credit balance of ₦810,500', 'a debit balance of ₦27,000', 'a credit balance of ₦13,500', 'D', 'Difference = ₦412,000 − ₦398,500 = ₦13,500. The credit side is short, so suspense has a credit balance of ₦13,500 (₦398,500 + ₦13,500 = ₦412,000).'],
  ['Final Accounts of Sole Traders', 'Trading account', 'e', 'Gross profit is the difference between', 'net sales and cost of goods sold', 'net profit and expenses', 'capital and drawings', 'total assets and total liabilities', 'A', 'Gross profit = net sales − cost of goods sold, and it is found in the trading account.'],
  ['Final Accounts of Sole Traders', 'Trading account', 'm', 'Opening stock ₦40,000; purchases ₦260,000; closing stock ₦55,000; sales ₦380,000. Gross profit is', '₦245,000', '₦135,000', '₦175,000', '₦80,000', 'B', 'Cost of goods sold = ₦40,000 + ₦260,000 − ₦55,000 = ₦245,000. Gross profit = ₦380,000 − ₦245,000 = ₦135,000.'],
  ['Final Accounts of Sole Traders', 'Trading account', 'h', 'Sales ₦500,000; returns inwards ₦20,000; opening stock ₦60,000; purchases ₦310,000; carriage inwards ₦10,000; returns outwards ₦15,000; closing stock ₦45,000. Gross profit is', '₦180,000', '₦130,000', '₦140,000', '₦160,000', 'D', 'Net sales = ₦500,000 − ₦20,000 = ₦480,000. Cost of goods sold = ₦60,000 + ₦310,000 + ₦10,000 − ₦15,000 − ₦45,000 = ₦320,000. Gross profit = ₦480,000 − ₦320,000 = ₦160,000.'],
  ['Final Accounts of Sole Traders', 'Profit and loss account', 'e', 'Which of the following is charged in the profit and loss account rather than the trading account?', 'carriage inwards', 'purchases', 'carriage outwards', 'returns inwards', 'C', 'Carriage outwards is a selling expense charged in the profit and loss account; the other items belong to the trading account.'],
  ['Final Accounts of Sole Traders', 'Balance sheet', 'e', 'Which of the following is a current asset?', 'motor vehicle', 'stock of goods', 'land and buildings', 'a bank loan repayable in five years', 'B', 'Stock is expected to be sold within a year, so it is a current asset; vehicles and buildings are fixed assets and the loan is a liability.'],
  ['Final Accounts of Sole Traders', 'Balance sheet', 'm', 'Opening capital ₦600,000; net profit ₦150,000; drawings ₦70,000. Closing capital is', '₦820,000', '₦520,000', '₦680,000', '₦750,000', 'C', 'Closing capital = opening capital + net profit − drawings = ₦600,000 + ₦150,000 − ₦70,000 = ₦680,000.'],
  ['Adjustments in Final Accounts', 'Accruals and prepayments', 'm', 'Rent paid during the year was ₦240,000, and rent of ₦40,000 was still owing at the year end. The rent charged to the profit and loss account is', '₦200,000', '₦280,000', '₦240,000', '₦40,000', 'B', 'Expense = amount paid + amount accrued = ₦240,000 + ₦40,000 = ₦280,000.'],
  ['Adjustments in Final Accounts', 'Accruals and prepayments', 'e', 'An expense owing at the end of the year appears in the balance sheet as a', 'current asset', 'fixed asset', 'current liability', 'part of capital', 'C', 'Accrued expenses are amounts owed and payable soon, so they are current liabilities.'],
  ['Adjustments in Final Accounts', 'Depreciation', 'm', 'A machine cost ₦500,000 and has an estimated scrap value of ₦50,000 after 5 years. Annual depreciation by the straight-line method is', '₦90,000', '₦100,000', '₦110,000', '₦450,000', 'A', 'Annual depreciation = (cost − scrap value) ÷ useful life = (₦500,000 − ₦50,000) ÷ 5 = ₦90,000.'],
  ['Adjustments in Final Accounts', 'Depreciation', 'h', 'A vehicle costing ₦800,000 is depreciated at 20% per annum by the reducing balance method. Its net book value at the end of year 2 is', '₦480,000', '₦640,000', '₦288,000', '₦512,000', 'D', 'Year 1: 20% × ₦800,000 = ₦160,000, leaving ₦640,000. Year 2: 20% × ₦640,000 = ₦128,000, leaving ₦512,000.'],
  ['Adjustments in Final Accounts', 'Bad debts and provision for doubtful debts', 'h', 'Debtors at the year end total ₦300,000 before bad debts of ₦20,000 are written off. A provision for doubtful debts of 5% of the remaining debtors is to be created. The provision is', '₦15,000', '₦14,000', '₦16,000', '₦1,000', 'B', 'Remaining debtors = ₦300,000 − ₦20,000 = ₦280,000. Provision = 5% × ₦280,000 = ₦14,000.'],
  ['Adjustments in Final Accounts', 'Bad debts and provision for doubtful debts', 'e', 'Bad debts written off are treated as', 'an expense in the profit and loss account', 'an addition to sales', 'a current asset in the balance sheet', 'an addition to capital', 'A', 'A debt that cannot be collected is a loss to the business, so it is charged as an expense in the profit and loss account.'],
  ['Control Accounts', 'Sales ledger control', 'm', 'Which of the following is entered on the credit side of the sales ledger control account?', 'credit sales', 'cash received from debtors', 'dishonoured cheques', 'opening debit balance of debtors', 'B', 'Cash received reduces what debtors owe, so it is credited; credit sales, dishonoured cheques and the opening balance are debits.'],
  ['Incomplete Records', 'Statement of affairs', 'm', 'A trader\'s capital was ₦250,000 at the start of the year and ₦340,000 at the end. Drawings were ₦60,000 and no new capital was introduced. Net profit for the year is', '₦90,000', '₦30,000', '₦150,000', '₦650,000', 'C', 'Net profit = closing capital − opening capital + drawings − new capital = ₦340,000 − ₦250,000 + ₦60,000 − ₦0 = ₦150,000.'],
  ['Partnership Accounts', 'Appropriation account', 'm', 'Where there is no partnership agreement, the Partnership Act provides that profits and losses are shared', 'in the ratio of capital contributed', 'in the ratio of years of service', 'according to the hours each partner works', 'equally among the partners', 'D', 'Without an agreement, partners share profits and losses equally and receive no salaries or interest on capital.'],
  ['Partnership Accounts', 'Appropriation account', 'h', 'Ade and Bola share profits and losses in the ratio 3:2. Net profit is ₦250,000. Ade receives a salary of ₦30,000, and interest on capital is ₦12,000 for Ade and ₦8,000 for Bola. Bola\'s share of the remaining profit is', '₦100,000', '₦120,000', '₦72,000', '₦80,000', 'D', 'Remaining profit = ₦250,000 − ₦30,000 − ₦12,000 − ₦8,000 = ₦200,000. Bola\'s share = 2/5 × ₦200,000 = ₦80,000.'],
  ['Company Accounts', 'Shares and debentures', 'e', 'Debenture holders of a company are', 'owners of the company who receive dividends', 'creditors of the company who receive interest', 'directors who manage the company', 'auditors of the company', 'B', 'Debentures are loans to the company, so their holders are creditors entitled to interest.'],
  ['Company Accounts', 'Shares and debentures', 'h', 'A company issued 200,000 ordinary shares of ₦1 each at ₦1.50 per share, fully paid. The share premium is', '₦300,000', '₦200,000', '₦100,000', '₦50,000', 'C', 'Premium per share = ₦1.50 − ₦1.00 = ₦0.50. Share premium = 200,000 × ₦0.50 = ₦100,000.'],
  ['Accounts of Not-for-Profit Organisations', 'Receipts and payments account', 'e', 'The receipts and payments account of a club is a summary of its', 'cash book', 'income and expenditure', 'assets and liabilities', 'trading activities only', 'A', 'A receipts and payments account summarises all cash and bank receipts and payments, like a cash book.'],
  ['Accounts of Not-for-Profit Organisations', 'Subscriptions', 'h', 'A club received subscriptions of ₦180,000 during the year, including ₦15,000 paid in advance for next year. Subscriptions of ₦10,000 for the year were still unpaid at the year end. There were no arrears or advances at the start of the year. Subscription income for the year is', '₦205,000', '₦175,000', '₦185,000', '₦155,000', 'B', 'Income = ₦180,000 − ₦15,000 (paid in advance) + ₦10,000 (in arrears) = ₦175,000.'],
  ['Accounts of Not-for-Profit Organisations', 'Income and expenditure account', 'e', 'In the accounts of a not-for-profit organisation, the equivalent of capital is the', 'accumulated fund', 'share capital', 'drawings account', 'suspense account', 'A', 'The accumulated fund is the excess of the organisation\'s assets over its liabilities, like capital in a business.'],
  ['Manufacturing Accounts', 'Prime cost and cost of production', 'm', 'Direct materials ₦200,000; direct labour ₦150,000; direct expenses ₦30,000; factory overheads ₦70,000. Prime cost is', '₦450,000', '₦350,000', '₦420,000', '₦380,000', 'D', 'Prime cost = direct materials + direct labour + direct expenses = ₦200,000 + ₦150,000 + ₦30,000 = ₦380,000. Factory overheads are added afterwards to get the cost of production.'],
  ['Departmental Accounts', 'Allocation of expenses', 'm', 'In departmental accounts, the rent of a shared building is most appropriately shared among departments on the basis of', 'floor area occupied', 'number of customers served', 'value of closing stock', 'number of telephone calls made', 'A', 'Rent relates to the space used, so floor area is the fairest basis of allocation.'],
  ['Branch Accounts', 'Branch accounting methods', 'h', 'Head office sends goods to its branch at cost plus 25%. Goods invoiced to the branch at ₦250,000 cost the head office', '₦187,500', '₦312,500', '₦200,000', '₦225,000', 'C', 'Invoice price = 125% of cost, so cost = ₦250,000 × 100/125 = ₦200,000. Check: ₦200,000 + 25% of ₦200,000 = ₦250,000.'],
  ['Public Sector Accounting', 'Sources of government revenue', 'e', 'Which of the following is a source of revenue for the Federal Government of Nigeria?', 'salaries of civil servants', 'pensions paid to retirees', 'capital expenditure on roads', 'customs and excise duties', 'D', 'Customs and excise duties are collected by the Federal Government; the other items are government spending.'],
  ['Public Sector Accounting', 'Consolidated Revenue Fund and controls', 'm', 'The main fund into which revenues received by the Federal Government of Nigeria are paid, and from which approved expenditure is made, is the', 'Consolidated Revenue Fund', 'Contingencies Fund', 'Sinking Fund', 'Development Fund', 'A', 'Federal Government revenues go into the Consolidated Revenue Fund unless a law directs them into another fund, and spending from it needs legislative approval.'],
  ['Interpretation of Accounts', 'Liquidity ratios', 'm', 'A business has current assets of ₦360,000 and current liabilities of ₦120,000. Its current ratio is', '1:3', '2:1', '4:1', '3:1', 'D', 'Current ratio = current assets ÷ current liabilities = ₦360,000 ÷ ₦120,000 = 3:1.'],
  ['Interpretation of Accounts', 'Liquidity ratios', 'h', 'Current assets are ₦360,000, including stock of ₦150,000, and current liabilities are ₦140,000. The acid-test (quick) ratio is', '2.57:1', '1.5:1', '1.07:1', '0.67:1', 'B', 'Quick assets = ₦360,000 − ₦150,000 = ₦210,000. Acid-test ratio = ₦210,000 ÷ ₦140,000 = 1.5:1.'],
  ['Interpretation of Accounts', 'Profitability ratios', 'm', 'Sales are ₦800,000 and gross profit is ₦200,000. The gross profit margin is', '25%', '33⅓%', '20%', '75%', 'A', 'Gross profit margin = gross profit ÷ sales × 100 = ₦200,000 ÷ ₦800,000 × 100 = 25%.'],
  ['Stock Valuation', 'Methods of stock valuation', 'm', 'When prices are rising, which method of stock valuation gives the highest value of closing stock?', 'last in, first out (LIFO)', 'weighted average cost', 'base stock', 'first in, first out (FIFO)', 'D', 'Under FIFO the closing stock is made up of the latest purchases, which cost the most when prices are rising.'],
];
