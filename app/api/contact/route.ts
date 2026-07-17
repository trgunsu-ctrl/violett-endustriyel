import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
console.log("API KEY:", process.env.RESEND_API_KEY);
export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    await resend.emails.send({
      from: "VIOLETT <noreply@violettmutfak.com.tr>",
      to: [
        "tr.gunsu@gmail.com",
        "mokuslak@hotmail.com",
      ],
      subject: `Yeni İletişim Formu - ${name}`,
      html: `
        <h2>Yeni Mesaj</h2>

        <p><strong>Ad Soyad:</strong> ${name}</p>
        <p><strong>E-Posta:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone}</p>

        <hr />

        <p>${message}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}