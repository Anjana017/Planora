import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { prisma } from "@/app/lib/db";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ message: "Invalid request" });
    }

    const userText = messages[messages.length - 1].content;
    const lower = userText.toLowerCase();

    /* ---------------- DB CONTEXT ---------------- */
    let dbContext = "";
    let isEventQuery = false;
    if (
      lower.includes("event") ||
      lower.includes("concert") ||
      lower.includes("festival") ||
      lower.includes("sports") ||
      lower.includes("music") ||
      lower.includes("tech") ||
      lower.includes("art") ||
      lower.includes("food") ||
      lower.includes("business")
    ) {
      isEventQuery = true;
            /* ---- Fetch Scraped Events ---- */
      let scrapedEvents: any[] = [];

      // try {
      //   const res = await fetch("http://127.0.0.1:8000/venues");
      //   if (res.ok) {
      //     const data = await res.json();
      //     scrapedEvents = Array.isArray(data?.venues)
      //       ? data.venues
      //       : Array.isArray(data)
      //       ? data
      //       : [];
      //   }
      // } catch (err) {
      //   console.error("Scraped fetch failed:", err);
      // }

      /* ---- Fetch Created Events ---- */
      const createdEvents = await prisma.event.findMany({
  where: {
    startDateTime: { gte: new Date() },
    status: "APPROVED",
  },
  orderBy: { startDateTime: "asc" },
  take: 10,
});

      const allEvents = createdEvents;


      let filteredEvents = allEvents;

// 🎯 Category filtering
if (lower.includes("tech")) {
  filteredEvents = filteredEvents.filter(e =>
    e.category?.toLowerCase().includes("tech")
  );
} else if (lower.includes("sports")) {
  filteredEvents = filteredEvents.filter(e =>
    e.category?.toLowerCase().includes("sport")
  );
} else if (lower.includes("music")) {
  filteredEvents = filteredEvents.filter(e =>
    e.category?.toLowerCase().includes("music")
  );
}

// get unique city words (like mumbai, chengannur, kochi)
const uniqueCities = [
  ...new Set(
    allEvents
      .map(e => e.city?.toLowerCase())
      .filter(Boolean)
      .flatMap(city => city.split(/[\s,:-]+/)) // split by space, colon, dash
  )
];

// detect if user mentioned any of those words
const mentionedCity = uniqueCities.find(cityWord =>
  lower.includes(cityWord)
);
// if user mentioned a city
if (mentionedCity) {
  filteredEvents = allEvents.filter(e =>
    e.city?.toLowerCase().includes(mentionedCity)
  );
}
if (filteredEvents.length === 0) {
  return NextResponse.json({
    message: "I don’t see any upcoming events in that location.",
  });
}

      dbContext = `
      EVENT DATA FROM ALL SOURCES (DATABASE + SCRAPED):

      ${filteredEvents
        .map(
          (e) =>
            `- ${e.title} (${e.category}) in ${e.city} on ${new Date(
              e.startDateTime
            ).toDateString()}`
        )
        .join("\n")}
      `;
      
    }
    /* ---------------- SYSTEM PROMPT ---------------- */
    const systemPrompt = `
You are Planora AI.

STRICT RULES:
1. You are ONLY allowed to use the event data provided below.
2. If the user asks for events in a specific city and none exist in the provided data,
   you MUST reply exactly:

   "I don’t see any upcoming events in that location."

3. You MUST NOT:
   - Suggest nearby cities
   - Suggest possible events
   - Guess
   - Recommend checking external websites
   - Add extra advice

4. If matching events exist, list only those matching events.
5. If no event data is provided, clearly say no events are available.
`;

    /* ---------------- LLM CALL ---------------- */
      const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      temperature: 0.2, // 🔽 reduces hallucination
      messages: [
        { role: "system", content: systemPrompt },
        ...(dbContext ? [{ role: "assistant", content: dbContext }] : []),
        ...messages,
      ],
    });


    return NextResponse.json({
      message: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("GROQ ERROR:", error);
    return NextResponse.json({
      message: "AI service temporarily unavailable. Please try again.",
    });
  }
}