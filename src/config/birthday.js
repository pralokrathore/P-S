/**
 * BirthdayOS — single source of truth.
 * Edit everything here: password, photos, letters, songs, notes, messages.
 * To use your own photos: drop files in src/assets/ and import them below.
 */
import memory1 from "../assets/myImages/oo3.jpg";
import memory2 from "../assets/myImages/oo7.jpg";
import memory3 from "../assets/myImages/oo2.jpg";
import memory4 from "../assets/myImages/oo5.jpg";
import memory5 from "../assets/myImages/oo1.jpg";
import memory6 from "../assets/myImages/oo3.jpg";
import memory7 from "../assets/myImages/oo4.jpg";
import memory8 from "../assets/myImages/oo6.jpg";
 import memory9 from "../assets/myImages/oo9.jpg";
import memory10 from "../assets/myImages/008.jpg";
import memory11 from "../assets/myImages/oo8.jpeg";
import memory12 from "../assets/myImages/oo10.jpg";
 import memory13 from "../assets/myImages/IMG_20260731_194702_891.jpg";
 import memory14 from "../assets/myImages/oo11.jpg";
  import memory15 from "../assets/myImages/oo12.jpg";
 import memory16 from "../assets/myImages/oo13.jpg";
  import memory17 from "../assets/myImages/oo14.jpg";
import memory18 from "../assets/myImages/oo15.jpg";
import memory19 from "../assets/myImages/oo16.jpg";
import memory20 from "../assets/myImages/oo17.jpg";
import memory21 from "../assets/myImages/oo18.jpg";
import memory22 from "../assets/myImages/oo19.jpg";
import memory23 from "../assets/myImages/oo21.jpg";
import memory24 from "../assets/myImages/22.jpg";
import memory25 from "../assets/myImages/oo24.mp4";
import memory26 from "../assets/myImages/oo28.mp4";
import memory27 from "../assets/myImages/oo27.mp4";
import memory28 from "../assets/myImages/oo33.mp4";
import memory29 from "../assets/myImages/oo31.mp4";
import memory30 from "../assets/myImages/oo34.jpeg";
import memory31 from "../assets/myImages/oo37.jpg";
import { video } from "motion/react-client";

import song1 from "../assets/Song/song1.mp3";
import song2 from "../assets/Song/song2.mp3";
import song3 from "../assets/Song/song3.mp3";
import song4 from "../assets/Song/song4.mp3";
import song5 from "../assets/Song/song5.mp3";


export const config = {
  /** Shown across the OS */
  her: "Shristi",
  from: "Tumhara BETU ",
  birthdayDate: "Augest 02",
  age: 22,

  /** Lock screen password (case-insensitive) — legacy, kept for reference */
  password: "iloveyou",
  passwordHint: "Three words. You hear them every night.",

  /** 2-digit PIN for the lock screen */
  pin: "23",
  pinHint: "You Forget My.... ♡",
  pinError: "Oops... That wasn't our secret PIN 💔",


  boot: {
    lines: [
      "BIOS check ............ ok",
      "mounting /memories .... ok",
      "loading /letters ...... ok",
      "warming up heart ...... ok",
    ],
    title: "Initializing BirthdayOS",
  },

  /** Envelope letter */
  letter: {
    title: "Open me first",
    date: "the night before your birthday",
    body: `My love,

I built you a little computer. Every folder in it is a piece of us — the mornings that ran late, the songs we ruined by singing, the way you laugh before the joke lands.

I couldn't fit a year of loving you into one card, so I made a whole desktop instead. Click everything. Open everything. It's all yours.

Happy birthday.`,
    signature: "always yours,",
  },

  /** Hero photo of the memory journey */
  hero: {
    src: memory5,
    caption: "first meet as bf_gf",
  },

  /** Polaroid wall — scattered with tape */
  polaroids: [
    { src: memory2, caption: "our table" },
    { src: memory10, caption: "string lights" },
    { src: memory9, caption: "the long drive" },
    { src: memory12, caption: "golden hour" },
  ],

  /** Timeline: photo + date + short story */
  timeline: [
    {
      src: memory3,
      date: "5 Sept",
      title: "The first picture of us",
      story: "You talked with your hands and I forgot every question I'd prepared.",
    },
    {
      src: memory2,
      date: "03 Apr",
      title: "Two coffees, one note",
      story: "You wrote something on a napkin and made me promise not to read it until home.",
    },
    {
      src: memory1,
      date: "19 feb",
      title: "The road that had no plan",
      story: "We missed the exit twice on purpose. Best wrong turn of my life.",
    },
  ],

  /** Scrapbook pages — photo + handwritten note */
  scrapbook: [
    { src: memory27, note: "the sun went down and you didn't stop talking. good." },
    { src: memory26, note: "how we eat" },
  ],
  scrapbook2: [
    { src: memory28, note: "" },
    { src: memory29, note: "" },
  ],
  scrapbook1: [
    { src: memory16, note: "" },
    { src: memory18, note: "" },
  ],
  scrapbookMY:[
    { src: memory12, note: "" },
    { src: memory18, note: "" },
  ],
  scrapbook3: [
    { src: memory25, note: "" },
    { src: memory28, note: "" },
  ],


  /** Film strip gallery */
  filmstrip: [memory13, memory14,memory19,  memory4, memory2,memory3 ],

  /** Memory wall — mixed media */
  wall: [
    { kind: "note", text: "Our first date along with my classmate " },
    { kind: "photo", src: memory2, label: "03 Apr" },
    { kind: "ticket", title: "Cinema — Row H, Seat 12", sub: "i kiss u and u kiss me back or so much🤭😘" },
    { kind: "photo", src: memory8, label: "19 Aug" },
    
    { kind: "note", text: "you steal my shirts and i let you" },
    { kind: "photo", src: memory31, label: "19 Aug" },
    
    { kind: "note", text: "your kisses and lovely massage on my shirt" },
    { kind: "photo", src: memory30, label: "19 Aug" },
    // { kind: "ticket", title: "Boarding pass — window seat", sub: "you always take the window." },
  ],

  /** Final emotional photo */
  finale: { src: memory7, caption: "and still, my favourite photo of us" },

  /** Playlist (vinyl player) */
  playlist: [
    { title: "Bairen", artist: "the time u need i'm.. ", length: "3:42" , src: song1 },
    { title: "Preet Re", artist: "for the mornings you sleep in", length: "4:05" , src: song2 },
    { title: "Thori der or ", artist: "for the drive  to home", length: "3:18" , src: song3 },
    { title: "Perfect", artist: "for right now", length: "2:57" , src: song4 },
    { title: "Jaan baan gaye", artist: "for the moments we share", length: "3:33" , src: song5 },
  ],

  /** Sticky love notes */
  notes: [
    "you make ordinary days feel like an occasion.",
    "your voice is my favourite sound in any room.",
    "i would choose you in every version of this life.",
    "you are the best thing that ever happened to me.",
    "thank you for the patience i did not deserve.",
    "you're the plot twist i keep re-reading.",
  ],

  /**
   * GALLERY — add as many images as you like. Every layout below reads from
   * this one list (or its own list), so dropping a new photo in is one line.
   */
  gallery: {
     hero:{ src: memory25, title: "chumiiiiiiiiiiiii...." , date: "", caption: "the light did all the work, but you smiled anyway." },
    /** Masonry / fullscreen viewer pool — unlimited entries */
    photos: [
      { src: memory13, title: "Golden hour", date: "", caption: "you, mid-laugh." },
      { src: memory14, title: "", date: "", caption: "my love" },
      { src: memory15, title: "", date: "", caption: "the night we didn't check the time." },
      { src: memory16, title: "Sunday morning", date: "", caption: "yaad hai vo movie ..." },
      { src: memory19, title: "That little street", date: "21 Nov", caption: "we walked it twice for no reason." },
      { src: memory18, title: "Home", date: "05 Dec", caption: "dekho college life kese hoti hai" },
      { src: memory17, title: "", date: "", caption: "pain mai bhi selfie lena hai " },
      { src: memory2, title: "Our table", date: "03 Apr", caption: "last hotel date " },
      { src: memory21, title: "", date: "", caption: "best wrong turn of my life." },
      { src: memory22, title: "", date: "", caption: "best wrong turn of my life." },
      { src: memory20, title: "", date: "", caption: "best wrong turn of my life." },
      { src: memory4, title: "", date: "", caption: "best wrong turn of my life." }
    ],
    /** Photos stacked like printed prints */
    stack: [memory21, memory20, memory22, memory5],
  },

  /** Secret folder */
  secret: {
    title: "do not open (open it)",
    body: "I practised asking you out for eleven days. Eleven. I had a note in my phone titled 'casual things to say'. None of it survived the moment you smiled.",
    /** Each reason becomes a flippable notebook page — add up to 100 */
    reasons: [
      "You say baacha/betuu like you mean it.",
      "You remember the small things I only said once.",
      "You tease with terrible technique.",
      "You are gentle with people who can't repay you.",
      "You make my worst days survivable.",
      "You laugh at my jokes before the ending.",
      "You fall asleep mid-sentence and it's adorable.",
      "You make every ordinary room feel like home.",
    ],
    dreams: [
      "Late-night drive with no destination",
      "Mountain trip, cold air, bad coffee",
      "Beach sunset, phones in the bag",
      "Movie marathon until 4am",
      "Celebrate many more birthdays together ❤️",
      "Achive our dreams together & marry each other",
    ],
    letter: `My love(futuer wife),

If you've found this folder, you've been clicking everything — which is exactly how you love, too. Completely, and without skipping anything.

Thank you for the year. Thank you for the patience. Thank you for the version of me you keep believing in.

I'd choose this, and you, again.`,
    hidden: [
      { src: memory11, caption: "" },
      { src: memory23,caption: "" },
      { src: memory24, caption: "" },
    ],
  },


  cake: {
    prompt: "Make a wish, then blow out the candles.",
    done: "Wish saved to /forever. ✦",
  },

  final: {
    typed: [
      "There is a version of this year without you.",
      "I don't like thinking about it.",
      "So here's to another one, loudly, with you.",
    ],
    question: "Will you keep making beautiful memories with me?",
    message:
      "Out of every moment life could have given me, meeting you will always be my favorite. Happy Birthday, My Love ❤️",
    credit: "Made with ❤️ by prashu",
  },
};


