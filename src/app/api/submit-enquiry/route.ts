import { NextResponse } from "next/server";
import { google } from "googleapis";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      parentName,
      phone,
      childName,
      childAge,
      program,
      visitDate,
      visitTime,
      offerCode,
      message,
    } = body;

    if (!parentName || !phone || !program) {
      return NextResponse.json(
        { error: "Parent name, phone, and program are required." },
        { status: 400 }
      );
    }

    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim().replace(/^["']|["']$/g, "");
    const rawKey = process.env.GOOGLE_PRIVATE_KEY || "";
    const privateKey = rawKey
      .trim()
      .replace(/^["']|["']$/g, "")
      .replace(/\\n/g, "\n")
      .replace(/\r/g, "");
    const spreadsheetId =
      process.env.GOOGLE_SHEET_ID?.trim().replace(/^["']|["']$/g, "") ||
      "1nECWgDEh34wWppdqfT-pqc4aoMCDYgea2zUYRDX9QL8";
    const sheetName =
      process.env.GOOGLE_SHEET_TAB_NAME?.trim().replace(/^["']|["']$/g, "") ||
      "Sheet1";

    if (!clientEmail || !privateKey) {
      return NextResponse.json(
        {
          error:
            "Missing GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY in environment variables.",
        },
        { status: 500 }
      );
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A:K`,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [
          [
            timestamp,
            parentName,
            phone,
            childName || "",
            childAge || "",
            program,
            visitDate || "",
            visitTime || "",
            offerCode || "",
            message || "",
            "Website",
          ],
        ],
      },
    });

    return NextResponse.json({
      success: true,
      message: "Saved to admissions sheet.",
    });
  } catch (error) {
    console.error("Google Sheets Error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unknown Google Sheets error",
      },
      { status: 500 }
    );
  }
}
