import { NextResponse } from "next/server";
import { google } from "googleapis";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { parentName, phone, childName, childAge, program, message } = body;

        if (!parentName || !phone || !program) {
            return NextResponse.json(
                { error: "Parent name, phone, and program are required." },
                { status: 400 }
            );
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            },
            scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });

        const sheets = google.sheets({ version: "v4", auth });
        const spreadsheetId = process.env.GOOGLE_SHEET_ID;
        const sheetName = process.env.GOOGLE_SHEET_TAB_NAME || "Sheet1";

        const timestamp = new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
        });

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: `${sheetName}!A:H`,
            valueInputOption: "USER_ENTERED",
            requestBody: {
                values: [
                    [
                        timestamp,
                        parentName,
                        phone,
                        childName || "",
                        childAge || "",
                        program,
                        message || "",
                        "Website",
                    ],
                ],
            },
        });

        return NextResponse.json({ success: true, message: "Saved to admissions sheet." });
    } catch (error) {
        console.error("Google Sheets Error:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Unknown Google Sheets error" },
            { status: 500 }
        );
    }
}