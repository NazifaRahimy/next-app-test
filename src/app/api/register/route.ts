// ==========================
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";


export async function POST(req: Request) {
try {
const { firstName, lastName, email, password, confirmPassword } = await req.json();


if (!firstName || !lastName || !email || !password || !confirmPassword) {
return NextResponse.json({ error: "All fields are required" }, { status: 400 });
}


if (password !== confirmPassword) {
return NextResponse.json({ error: "Passwords do not match" }, { status: 400 });
}


const existingUser = await prisma.user.findUnique({ where: { email } });
if (existingUser) {
return NextResponse.json({ error: "Email already exists" }, { status: 400 });
}


const hashedPassword = await bcrypt.hash(password, 10);


const user = await prisma.user.create({
data: {
name: `${firstName} ${lastName}`,
email,
password: hashedPassword,
},
});


return NextResponse.json({ message: "User registered successfully", user });
} catch (error) {
return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
}
}