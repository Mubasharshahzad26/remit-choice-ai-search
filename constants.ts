
import React from 'react';
// FIX: Import SiteIndexItem type for SITE_INDEX constant.
import type { SiteIndexItem } from './types';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, XIcon, PinterestIcon, TiktokIcon, SnapchatIcon, QuoraIcon, WhatsappIcon, MessengerIcon, TelegramIcon, SendIcon, DownloadIcon, GiftIcon, RedditIcon } from './components/Icons';

export const CATEGORIES = ['All', 'Website', 'Images', 'Videos', 'Offers', 'Social'];

export const POPULAR_SEARCHES = ['send money', 'track transaction', 'contact us', 'mobile app', 'tutorials', 'videos', 'offers', 'affiliate', 'fraud awareness', 'signup campaign', 'reset password', 'refer a friend', 'privacy policy', 'VIP tickets Arif Lohar', 'World Literacy Day Kindle', 'Friendship Day referral', 'Mystery Box sister', 'Photography Day calendar', 'Series of Happiness Nepal', 'Father’s Day wristwatch', 'Raksha Bandhan Nepal', 'Eid-ul-Adha Gambia sheep', 'Dashain giveaways scooter', 'Inamaat Unlimited motorbikes', 'Bonus Offer Bangladesh', 'Diamond Locket Bangladesh', 'Doubles Your Treat Bangladesh', 'Cash Back Gambia', 'Diwali offer', 'Teacher\'s Day'];

export const SPELL_CHECK_DICTIONARY = new Set(POPULAR_SEARCHES.flatMap(s => s.split(' ')));


export const HELPFUL_TIPS = [
    "Automate your savings: Set up automatic transfers to your savings account each payday. Even small amounts add up over time!",
    "Use the '30-day rule' for non-essential purchases. If you still want it after 30 days, then consider buying it.",
    "Planning a transfer? Use the Remit Choice app to set rate alerts and send money when the exchange rate is in your favor.",
    "Missing family? A quick call can mean the world. Stay connected with loved ones using the Remit Choice mobile app for easy money transfers.",
    "Review your subscriptions regularly. Cancel any services you no longer use to free up extra cash.",
    "Cook at home instead of eating out. It's a simple way to save a significant amount of money each month."
];

export const SOCIAL_LINKS = [
    { name: 'Facebook', url: 'https://www.facebook.com/RemitChoice', icon: FacebookIcon },
    { name: 'Instagram', url: 'https://www.instagram.com/remitchoice', icon: InstagramIcon },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/remitchoice/', icon: LinkedinIcon },
    { name: 'YouTube', url: 'https://www.youtube.com/@remitchoicelimited', icon: YoutubeIcon },
    { name: 'X', url: 'https://x.com/remitchoice', icon: XIcon },
    { name: 'Pinterest', url: 'https://www.pinterest.com/remitchoice', icon: PinterestIcon },
    { name: 'TikTok', url: 'https://www.tiktok.com/@remitchoice', icon: TiktokIcon },
    { name: 'Snapchat', url: 'https://www.snapchat.com/@remitchoice', icon: SnapchatIcon },
    { name: 'Quora', url: 'https://www.quora.com/profile/Remit-Choice-Limited', icon: QuoraIcon },
    { name: 'WhatsApp', url: 'https://whatsapp.com/channel/0029Vajl9Lv3QxRu65S4DP2B', icon: WhatsappIcon },
    { name: 'Messenger', url: 'https://www.messenger.com/channel/RemitChoice', icon: MessengerIcon },
    { name: 'Telegram', url: 'https://t.me/remitchoicelimited', icon: TelegramIcon },
    { name: 'Reddit', url: 'https://www.reddit.com/r/remitchoice', icon: RedditIcon },
];

export const CTA_DEFINITIONS: { [key: string]: { title: string; description: string; buttonText: string; href: string; icon: React.FC<any>; } } = {
    TRANSACTION: {
        title: "Ready to Send Money?",
        description: "Fast, secure, and reliable transfers at your fingertips.",
        buttonText: "Make a Transaction",
        href: "https://online.remitchoice.org/",
        icon: SendIcon
    },
    DOWNLOAD_APP: {
        title: "Get the Remit Choice App",
        description: "Send money anytime, anywhere from your mobile device.",
        buttonText: "Download Our App",
        href: "https://www.remitchoice.com/mobileapp",
        icon: DownloadIcon
    }
};

export const CTA_KEYWORDS = {
    LIVE_RATE: ['rate', 'exchange', 'currency', 'pkr', 'bdt', 'npr', 'inr', 'fee'],
    TRANSACTION: ['send', 'transfer', 'transaction', 'money'],
    DOWNLOAD_APP: ['app', 'mobile', 'download', 'install', 'phone', 'google play', 'apple store'],
    SUBSCRIBE_OFFERS: ['offer', 'campaign', 'promotion', 'deal', 'discount', 'bonus', 'newsletter', 'subscribe']
};

export const SENDING_COUNTRIES = [
    { name: 'Australia', code: 'AUD', flag: '🇦🇺' },
    { name: 'Austria', code: 'EUR', flag: '🇦🇹' },
    { name: 'Belgium', code: 'EUR', flag: '🇧🇪' },
    { name: 'Bulgaria', code: 'BGN', flag: '🇧🇬' },
    { name: 'Croatia', code: 'EUR', flag: '🇭🇷' },
    { name: 'Cyprus', code: 'EUR', flag: '🇨🇾' },
    { name: 'Czech Republic', code: 'CZK', flag: '🇨🇿' },
    { name: 'Denmark', code: 'DKK', flag: '🇩🇰' },
    { name: 'Estonia', code: 'EUR', flag: '🇪🇪' },
    { name: 'Finland', code: 'EUR', flag: '🇫🇮' },
    { name: 'France', code: 'EUR', flag: '🇫🇷' },
    { name: 'Germany', code: 'EUR', flag: '🇩🇪' },
    { name: 'Gibraltar', code: 'GIP', flag: '🇬🇮' },
    { name: 'Greece', code: 'EUR', flag: '🇬🇷' },
    { name: 'Hungary', code: 'HUF', flag: '🇭🇺' },
    { name: 'Iceland', code: 'ISK', flag: '🇮🇸' },
    { name: 'Ireland', code: 'EUR', flag: '🇮🇪' },
    { name: 'Italy', code: 'EUR', flag: '🇮🇹' },
    { name: 'Latvia', code: 'EUR', flag: '🇱🇻' },
    { name: 'Lithuania', code: 'EUR', flag: '🇱🇹' },
    { name: 'Luxembourg', code: 'EUR', flag: '🇱🇺' },
    { name: 'Malta', code: 'EUR', flag: '🇲🇹' },
    { name: 'Netherlands', code: 'EUR', flag: '🇳🇱' },
    { name: 'New Zealand', code: 'NZD', flag: '🇳🇿' },
    { name: 'Norway', code: 'NOK', flag: '🇳🇴' },
    { name: 'Poland', code: 'PLN', flag: '🇵🇱' },
    { name: 'Portugal', code: 'EUR', flag: '🇵🇹' },
    { name: 'Romania', code: 'RON', flag: '🇷🇴' },
    { name: 'Slovakia', code: 'EUR', flag: '🇸🇰' },
    { name: 'Slovenia', code: 'EUR', flag: '🇸🇮' },
    { name: 'Spain', code: 'EUR', flag: '🇪🇸' },
    { name: 'Sweden', code: 'SEK', flag: '🇸🇪' },
    { name: 'Switzerland', code: 'CHF', flag: '🇨🇭' },
    { name: 'United Kingdom', code: 'GBP', flag: '🇬🇧' },
];

// FIX: Export LEAD_FORM_COUNTRIES derived from SENDING_COUNTRIES to resolve import error.
export const LEAD_FORM_COUNTRIES = SENDING_COUNTRIES.map(c => c.name);

export const RECIPIENT_COUNTRIES = [
    // Africa
    { name: 'Benin', code: 'XOF', flag: '🇧🇯' },
    { name: 'Botswana', code: 'BWP', flag: '🇧🇼' },
    { name: 'Burkina Faso', code: 'XOF', flag: '🇧🇫' },
    { name: 'Burundi', code: 'BIF', flag: '🇧🇮' },
    { name: 'Cameroon', code: 'XAF', flag: '🇨🇲' },
    { name: 'Cote D\'Ivoire', code: 'XOF', flag: '🇨🇮' },
    { name: 'Ethiopia', code: 'ETB', flag: '🇪🇹' },
    { name: 'Gambia', code: 'GMD', flag: '🇬🇲' },
    { name: 'Ghana', code: 'GHS', flag: '🇬🇭' },
    { name: 'Guinea', code: 'GNF', flag: '🇬🇳' },
    { name: 'Guinea-Bissau', code: 'XOF', flag: '🇬🇼' },
    { name: 'Kenya', code: 'KES', flag: '🇰🇪' },
    { name: 'Malawi', code: 'MWK', flag: '🇲🇼' },
    { name: 'Mali', code: 'XOF', flag: '🇲🇱' },
    { name: 'Niger', code: 'XOF', flag: '🇳🇪' },
    { name: 'Nigeria', code: 'NGN', flag: '🇳🇬' },
    { name: 'Rwanda', code: 'RWF', flag: '🇷🇼' },
    { name: 'Senegal', code: 'XOF', flag: '🇸🇳' },
    { name: 'Sierra Leone', code: 'SLL', flag: '🇸🇱' },
    { name: 'South Africa', code: 'ZAR', flag: '🇿🇦' },
    { name: 'Tanzania', code: 'TZS', flag: '🇹🇿' },
    { name: 'Togo', code: 'XOF', flag: '🇹🇬' },
    { name: 'Uganda', code: 'UGX', flag: '🇺🇬' },
    { name: 'Zambia', code: 'ZMW', flag: '🇿🇲' },
    { name: 'Zimbabwe', code: 'ZWL', flag: '🇿🇼' },
    // Asia
    { name: 'Bangladesh', code: 'BDT', flag: '🇧🇩' },
    { name: 'India', code: 'INR', flag: '🇮🇳' },
    { name: 'Indonesia', code: 'IDR', flag: '🇮🇩' },
    { name: 'Malaysia', code: 'MYR', flag: '🇲🇾' },
    { name: 'Nepal', code: 'NPR', flag: '🇳🇵' },
    { name: 'Pakistan', code: 'PKR', flag: '🇵🇰' },
    { name: 'Philippines', code: 'PHP', flag: '🇵🇭' },
    { name: 'Sri Lanka', code: 'LKR', flag: '🇱🇰' },
    { name: 'Thailand', code: 'THB', flag: '🇹🇭' },
    // Europe
    { name: 'Austria', code: 'EUR', flag: '🇦🇹' },
    { name: 'Belgium', code: 'EUR', flag: '🇧🇪' },
    { name: 'Germany', code: 'EUR', flag: '🇩🇪' },
    { name: 'France', code: 'EUR', flag: '🇫🇷' },
    { name: 'Italy', code: 'EUR', flag: '🇮🇹' },
    { name: 'Spain', code: 'EUR', flag: '🇪🇸' },
];

export const WEBSITE_CATEGORIES = ['General', 'FAQs', 'Legal', 'Countries', 'News'];

const YOUTUBE_PLACEHOLDER_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyOCAyMCI+PHBhdGggZmlsbD0iI0ZGMDAwMCIgZD0iTTI3LjQgMy4xcy0uMy0yLjEtMS4yLTNDMjUuMi4yIDI0IC4xIDIyLjYuMSAxOSAuMSAxNCAuMSAxNCAuMXMtNSAwLTguNi4xQzQgLjEgMi44LjIgMS44IDEuMS45IDIuMS42IDQuMi42IDQuMnMtLjMgMi41LS4zIDV2MS42YzAgMi41LjMgNSAuMyA1cy4zIDIuMSAxLjIgM2MxIC45IDIuMyAxIDMuOSAxLjEgMy42LjEgOC42LjEgOC42LjFzNSAwIDguNi0uMWMxLjYgMCAyLjgtLjEgMy44LTEuMS45LTEgMS4yLTMgMS4yLTNzLjMtMi41LjMtNXYtMS42YzAtMi41LS4zLTUtLjMtNXoiLz48cGF0aCBmaWxsPSIjRkZGRkZGIiBkPSJNMTEuMiAxNC4zVjcuN2w2LjggMy4zLTYuOCAzLjN6Ii8+PC9zdmc+';

// FIX: Add SITE_INDEX export with sample data to resolve import error.
export const SITE_INDEX: SiteIndexItem[] = [
    {
        title: 'How to Send Money with Remit Choice',
        url: 'https://www.remitchoice.com/how-it-works',
        category: 'General',
        keywords: 'send money, transfer, how to, steps, guide',
        snippet: 'Learn how to send money internationally in just a few simple steps with Remit Choice. Sign up, enter transfer details, and send securely online.'
    },
    {
        title: 'Track Your Transaction Status',
        url: 'https://online.remitchoice.org/track-transfer',
        category: 'General',
        keywords: 'track transaction, status, transfer, find, monitor',
        snippet: 'Easily track the status of your money transfer. Enter your transaction reference number to get real-time updates on your remittance.'
    },
    {
        title: 'Contact Customer Support',
        url: 'https://www.remitchoice.com/contact-us',
        category: 'General',
        keywords: 'contact us, support, help, customer service, phone, email',
        snippet: 'Have questions? Contact our friendly customer support team 24/7. We are here to help you with your money transfer needs via phone, email, or live chat.'
    },
    {
        title: 'Download the Remit Choice Mobile App',
        url: 'https://www.remitchoice.com/mobileapp',
        category: 'General',
        keywords: 'mobile app, download, ios, android, google play, apple store',
        snippet: 'Send money on the go with the Remit Choice mobile app. Available for both Android and iOS devices. Download today for a faster, more convenient experience.',
        imageUrl: 'https://www.remitchoice.com/assets/images/mobile-app.png'
    },
    {
        title: "All Offers & Campaigns",
        url: "https://www.remitchoice.com/offers-campaigns",
        category: "Offers",
        keywords: "offers, campaigns, promotions, deals, all",
        snippet: "Explore all active and past offers from Remit Choice. Find the latest promotions, giveaways, and special deals.",
        imageUrl: "https://www.remitchoice.com/assets/images/campaign1.jpg",
        endDate: "2024-01-01"
    },
    {
        title: 'Father’s Day Special: Win a Wristwatch!',
        url: 'https://www.remitchoice.com/campaign-detail/fathers-day-campaign-legacy-of-love-time-for-dad',
        category: 'Offers',
        keywords: 'offer, promotion, father\'s day, wristwatch, contest, giveaway',
        snippet: 'Celebrate Father\'s Day! Send money to your loved ones and get a chance to win an exclusive wristwatch. Offer valid until June 20th.',
        imageUrl: 'https://www.remitchoice.com/dpanel/webpics/campaign/fathers-day-2025.jpg',
        startDate: '2024-06-01',
        endDate: '2024-06-20'
    },
    {
        title: 'Refer a Friend and Earn Rewards',
        url: 'https://www.remitchoice.com/refer-a-friend',
        category: 'Offers',
        keywords: 'refer a friend, referral, bonus, reward, earn money',
        snippet: 'Invite your friends to Remit Choice and earn a reward for every friend who completes their first transfer. It\'s a win-win for everyone!',
        imageUrl: 'https://www.remitchoice.com/assets/images/offer-refer-friend.png'
    },
    {
        title: "VIP tickets for Arif Lohar show",
        url: "https://www.remitchoice.com/campaign-detail/send-more-win-vip-access-arif-lohar-co-live-in-glasgow",
        category: "Offers",
        keywords: "arif lohar, vip tickets, concert, offer, promotion, glasgow",
        snippet: "Get a chance to win VIP tickets to the Arif Lohar concert in Glasgow by sending money through Remit Choice.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/22219-glasgow-event-tk.jpg",
        startDate: "2024-07-01",
        endDate: "2024-07-31"
    },
    {
        title: "World Literacy Day Kindle Giveaway",
        url: "https://www.remitchoice.com/campaign-detail/world-literacy-day-campaign-win-a-kindle-with-remit-choice",
        category: "Offers",
        keywords: "world literacy day, kindle, giveaway, offer, promotion",
        snippet: "Celebrate World Literacy Day with us! Participate in our giveaway for a chance to win a brand new Amazon Kindle.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/world-literacy-day-2025.jpg",
        startDate: "2023-09-01",
        endDate: "2023-09-08"
    },
    {
        title: "Biggest Giveaways for The Gambia This Year",
        url: "https://www.remitchoice.com/campaign-detail/biggest-giveaways-for-the-gambia-this-year",
        category: "Offers",
        keywords: "gambia, giveaway, umrah, iphone, prizes",
        snippet: "Our biggest giveaway for The Gambia is here! Send money for a chance to win Umrah tickets, iPhones, and more.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/gambia-offer.jpg",
        startDate: "2023-10-01",
        endDate: "2024-01-31"
    },
    {
        title: "Honouring Teachers with Exclusive Rewards",
        url: "https://www.remitchoice.com/campaign-detail/honouring-teachers-with-more-than-wordsexclusive-rewards-await",
        category: "Offers",
        keywords: "teachers day, offer, campaign, rewards, exclusive",
        snippet: "To honor the incredible dedication of teachers, we're offering exclusive rewards. Send money to show your appreciation.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/international-teachers-day-2025%20(1).jpg",
        endDate: "2023-10-05"
    },
    {
        title: "World Food Day: Let's Fight Hunger Together",
        url: "https://www.remitchoice.com/campaign-detail/world-food-day-campaign-together-lets-fight-hunger",
        category: "Offers",
        keywords: "world food day, campaign, charity, support, hunger",
        snippet: "Join Remit Choice this World Food Day. With every transfer, you help us contribute to fighting hunger.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/38755-world-food-day-2025.png",
        startDate: "2023-10-14",
        endDate: "2023-10-16"
    },
    {
        title: "Win a VIP Meet & Greet in Rotterdam",
        url: "https://www.remitchoice.com/campaign-detail/from-remittance-to-rhythm-win-a-vip-meet-greet-in-rotterdam",
        category: "Offers",
        keywords: "rotterdam, rahat fateh ali khan, meet and greet, vip, concert",
        snippet: "From Remittance to Rhythm: Send money and get a chance to win a VIP meet & greet in Rotterdam.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/rahat-fateh-ali-khan-event.jpg",
        endDate: "2023-11-01"
    },
    {
        title: "Uganda's Independence Day Surprise",
        url: "https://www.remitchoice.com/campaign-detail/celebrating-ugandas-independence-with-a-special-surprise",
        category: "Offers",
        keywords: "uganda, independence day, offer, surprise",
        snippet: "We're celebrating Uganda's Independence with a special surprise for our customers sending money to Uganda.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/uganda-independance-day-2025.jpg",
        endDate: "2023-10-09"
    },
    {
        title: "Diwali Gift Mode is ON for India",
        url: "https://www.remitchoice.com/campaign-detail/diwali-gift-mode-is-on-for-india",
        category: "Offers",
        keywords: "diwali, offer, india, gift, promotion",
        snippet: "Celebrate the festival of lights! Send money to India and enjoy our special Diwali offers.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/diwali-2025.jpg",
        startDate: "2023-10-25",
        endDate: "2023-11-05"
    },
    {
        title: "Friendship Day Offer",
        url: "https://www.remitchoice.com/campaign-detail/friendship-day-offer-theworldweshare",
        category: "Offers",
        keywords: "friendship day, offer, share, rewards",
        snippet: "Celebrate Friendship Day by sending money to your friends. Special rewards and offers on transfers.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/international-friendship-day.jpg",
        endDate: "2023-08-01"
    },
    {
        title: "Win a Mystery Box for Your Sister",
        url: "https://www.remitchoice.com/campaign-detail/win-a-mystery-box-for-your-sister",
        category: "Offers",
        keywords: "sister day, mystery box, giveaway, offer",
        snippet: "Show your sister some love! Send money and get a chance to win a special mystery box for her.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/international-sister-day.png",
        endDate: "2023-08-07"
    },
    {
        title: "Photography Day: Share Memories",
        url: "https://www.remitchoice.com/campaign-detail/send-money-today-share-memories-for-the-next-two-years",
        category: "Offers",
        keywords: "photography day, memories, google photos, storage",
        snippet: "Send money today and share memories for the next two years with a complimentary Google Photos storage subscription.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/Photographyday700x300.jpg",
        endDate: "2023-08-21"
    },
    {
        title: "Series of Happiness for Nepal",
        url: "https://www.remitchoice.com/campaign-detail/remit-choice-and-nepal-remit-presents-the-series-of-happiness-for-nepal",
        category: "Offers",
        keywords: "series of happiness, nepal, raksha bandhan, dashain, tihar",
        snippet: "Remit Choice and Nepal Remit present the Series of Happiness for Nepal, with special offers for Raksha Bandhan, Dashain, and Tihar.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/35058-tihar-remit-choice.jpg",
        endDate: "2023-11-15"
    },
    {
        title: "Raksha Bandhan Offer for Nepal",
        url: "https://www.remitchoice.com/campaign-detail/raksha-bandhan-offer-for-nepal",
        category: "Offers",
        keywords: "raksha bandhan, nepal, offer, nepal remit",
        snippet: "Celebrate Raksha Bandhan by sending money to Nepal and enjoy special offers with Nepal Remit.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/Raksha_Bandhan_%C2%A3100.jpg",
        endDate: "2023-08-31"
    },
    {
        title: "Eid-ul-Adha Gambia Offer",
        url: "https://www.remitchoice.com/campaign-detail/go-at-transfer-eid-ul-adha-gambia-offer",
        category: "Offers",
        keywords: "eid ul adha, gambia, offer, sheep, giveaway",
        snippet: "Celebrate Eid-ul-Adha by sending money to The Gambia for a chance to win a sheep for your family.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/Tubaski_Muha.jpg",
        endDate: "2024-06-15"
    },
    {
        title: "Dashain Giveaways with Nepal Remit",
        url: "https://www.remitchoice.com/campaign-detail/utsav-chaliraheko-cha-dashain-giveaways-with-remit-choice-nepal-remit",
        category: "Offers",
        keywords: "dashain, giveaway, nepal, scooter, prizes",
        snippet: "Celebrate Dashain with Remit Choice and Nepal Remit! Win a scooter and other exciting prizes.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/Dashain_Giveaways.jpg",
        endDate: "2023-10-24"
    },
    {
        title: "Inamaat Unlimited Campaign for Pakistan",
        url: "https://www.remitchoice.com/campaign-detail/inamaat-unlimited-campaign-win-prizes-with-remit-choice-ubl",
        category: "Offers",
        keywords: "inamaat unlimited, pakistan, ubl, prizes, win, motorbike, gold",
        snippet: "Win motorbikes, gold, and more with the Inamaat Unlimited campaign when you send money to Pakistan with Remit Choice and UBL.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/82318-UBL_Bike_and_Gold_Compaign.jpg",
        endDate: "2024-03-01"
    },
    {
        title: "Bonus Offer for Bangladesh",
        url: "https://www.remitchoice.com/campaign-detail/bonus-offer-for-bangladesh",
        category: "Offers",
        keywords: "bangladesh, bonus, offer, bkash",
        snippet: "Get a special bonus when you send money to Bangladesh via bKash. Don't miss out on this limited-time offer.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/Bangladesh_2023_bkash.jpg",
        endDate: "2024-02-01"
    },
    {
        title: "Win a Diamond Locket for Valentine's Day",
        url: "https://www.remitchoice.com/campaign-detail/diamond-locket-offer-for-bangladesh",
        category: "Offers",
        keywords: "diamond locket, valentine's day, bangladesh, offer, giveaway",
        snippet: "Celebrate Valentine's Day by sending money to Bangladesh and get a chance to win a beautiful diamond locket.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/bekash-diamond-%20locket-valentine.jpg",
        startDate: "2024-02-01",
        endDate: "2024-02-14"
    },
    {
        title: "Cash Back Offer for Ghanaians",
        url: "https://www.remitchoice.com/campaign-detail/cash-back-offer-for-ghanaians-",
        category: "Offers",
        keywords: "cash back, ghana, offer, zeepay",
        snippet: "Get instant cash back on your transfers to Ghana. A special offer for our valued customers.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/cedis-zeepay.jpg",
        endDate: "2024-01-01"
    },
    {
        title: "1% Cash Back Offer for Gambia",
        url: "https://www.remitchoice.com/campaign-detail/1-cash-back-offer-for-gambia-",
        category: "Offers",
        keywords: "cash back, gambia, offer, afia",
        snippet: "Enjoy a 1% cash back on every transaction you make to The Gambia. Send more, save more!",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/cash-back-gambia-afia.png",
        endDate: "2024-01-01"
    },
    {
        title: 'How to Send Money with Remit Choice App',
        url: 'https://www.youtube.com/watch?v=-y-7-b0z-tQ',
        category: 'Videos',
        keywords: 'video, tutorial, guide, send money, mobile app',
        snippet: 'A step-by-step guide on how to send money internationally using the Remit Choice mobile application.',
        videoId: '-y-7-b0z-tQ',
        imageUrl: YOUTUBE_PLACEHOLDER_IMAGE
    },
    {
        title: 'How to Make a Transaction with Remit Choice App',
        url: 'https://www.youtube.com/watch?v=0Gzs342x8-U',
        category: 'Videos',
        keywords: 'video, tutorial, guide, transaction, mobile app',
        snippet: 'Learn how to complete a transaction quickly and securely with the Remit Choice app.',
        videoId: '0Gzs342x8-U',
        imageUrl: YOUTUBE_PLACEHOLDER_IMAGE
    },
     {
        title: 'How to Use Open Banking with Remit Choice',
        url: 'https://www.youtube.com/watch?v=52h-kQM0x_8',
        category: 'Videos',
        keywords: 'video, tutorial, guide, open banking, secure payments',
        snippet: 'Discover the benefits of using Open Banking for faster and more secure payments with Remit Choice.',
        videoId: '52h-kQM0x_8',
        imageUrl: YOUTUBE_PLACEHOLDER_IMAGE
    },
    {
        title: 'Follow Us on Facebook for Updates',
        url: 'https://www.facebook.com/RemitChoice',
        category: 'Social',
        keywords: 'social media, facebook, page, community, updates',
        snippet: 'Join our community on Facebook! Follow us for the latest news, offers, and updates from Remit Choice.',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-facebook.png'
    },
    {
        title: 'Remit Choice Expands Services to 10 New Countries',
        url: 'https://www.remitchoice.com/news/expansion-2024',
        category: 'News',
        keywords: 'news, press release, expansion, new countries',
        snippet: 'We are excited to announce that Remit Choice now offers money transfer services to 10 new countries across Africa and Asia.'
    },
    {
        title: 'Remit Choice Blog: News, Updates, and Stories',
        url: 'https://blog.remitchoice.com',
        category: 'News',
        keywords: 'blog, news, updates, articles, stories, press release',
        snippet: 'Visit the official Remit Choice blog for the latest news, company updates, financial tips, and stories from our community.',
        imageUrl: 'https://www.remitchoice.com/assets/images/blog-banner.jpg'
    },
    {
        title: "Privacy Policy",
        url: "https://www.remitchoice.com/privacy-policy",
        category: "Legal",
        keywords: "privacy, policy, legal, data, security",
        snippet: "Read our privacy policy to understand how we collect, use, and protect your personal information."
    },
    {
        title: "Remit Choice Homepage Banner",
        url: "https://www.remitchoice.com/",
        category: "Images",
        keywords: "homepage, banner, main",
        snippet: "Main banner image from the Remit Choice homepage.",
        imageUrl: "https://www.remitchoice.com/assets/images/logo-header.webp"
    },
    {
        title: "Send money to Pakistan",
        url: "https://www.remitchoice.com/fee-free-send-money-to/pakistan",
        category: "Images",
        keywords: "send money, Pakistan, UBL, Bank Al Habib, MCB",
        snippet: "Send money to Pakistan through various payout partners like UBL, Bank Al Habib, and MCB.",
        imageUrl: "https://www.remitchoice.com/webpics/99584-hassle-free-trnsfer-transparent-exchange-rates.png"
    },
    {
        title: "International Teacher's Day Campaign",
        url: "https://www.remitchoice.com/offers-campaigns",
        category: "Images",
        keywords: "teachers day, campaign, offer, promotion",
        snippet: "Image for the International Teacher's Day promotion.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/international-teachers-day-2025%20(1).jpg"
    },
    {
        title: "Diwali 2025 Campaign",
        url: "https://www.remitchoice.com/offers-campaigns",
        category: "Images",
        keywords: "diwali, 2025, campaign, offer, promotion",
        snippet: "Promotional image for the Diwali 2025 campaign.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/diwali-2025.jpg"
    },
    {
        title: "World Literacy Day 2025 Campaign",
        url: "https://www.remitchoice.com/offers-campaigns",
        category: "Images",
        keywords: "world literacy day, 2025, campaign, offer, promotion",
        snippet: "Promotional image for the World Literacy Day 2025 campaign.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/world-literacy-day-2025.jpg"
    },
    {
        title: "Father's Day 2025 Campaign",
        url: "https://www.remitchoice.com/offers-campaigns",
        category: "Images",
        keywords: "fathers day, 2025, campaign, offer, promotion",
        snippet: "Promotional image for the Father's Day 2025 campaign.",
        imageUrl: "https://www.remitchoice.com/dpanel/webpics/campaign/fathers-day-2025.jpg"
    },
    {
        title: "Mobile App Features: Rate Alert",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, rate alert",
        snippet: "Image showcasing the rate alert feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/rate-alert.webp"
    },
    {
        title: "Mobile App Features: Biometric Security",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, security, biometric",
        snippet: "Image showcasing the biometric security feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/boimatric-seruity.webp"
    },
    {
        title: "Mobile App Features: Chat Support",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, chat, support",
        snippet: "Image showcasing the chat support feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/chat-support.webp"
    },
    {
        title: "Mobile App Features: Document Upload",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, document upload",
        snippet: "Image showcasing the document upload feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/document-upload.webp"
    },
    {
        title: "Mobile App Features: Transfer Tracking",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, transfer tracking",
        snippet: "Image showcasing the transfer tracking feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/transfer-tracking.webp"
    },
    {
        title: "Mobile App Features: Beneficiary Management",
        url: "https://www.remitchoice.com/mobileapp",
        category: "Images",
        keywords: "mobile app, feature, beneficiary management",
        snippet: "Image showcasing the beneficiary management feature in the Remit Choice mobile app.",
        imageUrl: "https://www.remitchoice.com/assets/images/benificiary-management.webp"
    },
    {
        title: "About Us Image",
        url: "https://www.remitchoice.com/about-us",
        category: "Images",
        keywords: "about us, company",
        snippet: "Image from the About Us page of Remit Choice.",
        imageUrl: "https://www.remitchoice.com/assets/images/abt-image.webp"
    },
    {
        title: "Refer a Friend Steps",
        url: "https://www.remitchoice.com/refer-a-friend",
        category: "Images",
        keywords: "refer a friend, steps, guide",
        snippet: "Visual guide on how to refer a friend and earn rewards.",
        imageUrl: "https://www.remitchoice.com/assets/images/step-1-2.webp"
    },
    {
        title: "Fraud Awareness Information",
        url: "https://www.remitchoice.com/fraud-awareness",
        category: "Images",
        keywords: "fraud awareness, security",
        snippet: "Informational image about fraud awareness and security.",
        imageUrl: "https://www.remitchoice.com/assets/images/refer-imgs.webp"
    },
    {
        title: "Affiliate Program Deal Image",
        url: "https://www.remitchoice.com/affiliate-programs",
        category: "Images",
        keywords: "affiliate program, deal",
        snippet: "Image related to the Remit Choice affiliate program.",
        imageUrl: "https://www.remitchoice.com/assets/images/deal-images.JPG"
    },
    {
        title: "Send money to Benin",
        url: "https://www.remitchoice.com/fee-free-send-money-to/benin",
        category: "Images",
        keywords: "send money, Benin",
        snippet: "Information about sending money to Benin.",
        imageUrl: "https://www.remitchoice.com/webpics/money-transfer-abroad-as-easy-as-music.jpg"
    },
    {
        title: 'Follow Us on Instagram for Stories and Photos',
        url: 'https://www.instagram.com/remitchoice',
        category: 'Social',
        keywords: 'social media, instagram, photos, stories, community',
        snippet: 'Check out our latest photos, stories, and reels on Instagram. Follow @remitchoice for a behind-the-scenes look!',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-instagram.png'
    },
    {
        title: 'Subscribe to our YouTube Channel',
        url: 'https://www.youtube.com/@remitchoicelimited',
        category: 'Social',
        keywords: 'social media, youtube, videos, tutorials, guides',
        snippet: 'Watch tutorials, customer stories, and company updates on our official YouTube channel.',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-youtube.png'
    },
    {
        title: 'Follow Us on X for Real-Time News',
        url: 'https://x.com/remitchoice',
        category: 'Social',
        keywords: 'social media, x, twitter, news, updates, real-time',
        snippet: 'Get the latest news and real-time updates by following us on X (formerly Twitter).',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-x.png'
    },
    {
        title: 'Connect with Us on LinkedIn',
        url: 'https://www.linkedin.com/company/remitchoice',
        category: 'Social',
        keywords: 'social media, linkedin, professional, company, corporate, news',
        snippet: 'Follow Remit Choice on LinkedIn for company news, career opportunities, and professional insights.',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-linkedin.png'
    },
    {
        title: 'Join the Fun on TikTok',
        url: 'https://www.tiktok.com/@remitchoice',
        category: 'Social',
        keywords: 'social media, tiktok, videos, fun, community',
        snippet: 'Follow us on TikTok for fun videos, tips, and community content!',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-tiktok.png'
    },
    {
        title: 'Get Inspired on Pinterest',
        url: 'https://www.pinterest.com/remitchoice',
        category: 'Social',
        keywords: 'social media, pinterest, inspiration, ideas, visuals',
        snippet: 'Discover inspiring visuals and ideas on our Pinterest boards. Follow Remit Choice for creative content.',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-pinterest.png'
    },
    {
        title: 'Join our WhatsApp Channel for Direct Updates',
        url: 'https://whatsapp.com/channel/0029Vajl9Lv3QxRu65S4DP2B',
        category: 'Social',
        keywords: 'social media, whatsapp, channel, updates, direct',
        snippet: 'Subscribe to our WhatsApp channel to get the latest offers and news delivered directly to your phone.',
        imageUrl: 'https://www.remitchoice.com/assets/images/social-whatsapp.png'
    },
    {
        title: 'Join Our Social Community',
        url: 'https://www.remitchoice.com/social-community',
        category: 'Social',
        keywords: 'social media, community, connect, all platforms',
        snippet: 'Connect with us across all our social platforms. Visit our social community page to find all our official accounts.',
        imageUrl: 'https://www.remitchoice.com/assets/images/saa.jpg'
    }
];