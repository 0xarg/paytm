import prisma from "@/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{params}:{params:{accountNumber:string}}){
    try {
        const account = await prisma.account.findFirst({
            where:{
                number: parseInt(params.accountNumber)
            }
        });

        return NextResponse.json({
            account
        }, {status:200})

    } catch (error) {
        console.log(error);
        return NextResponse.json({
            message:"Internal Server Error"
        }, {status:500});
    };
} 



export async function PUT(
  req: NextRequest,
  { params }: { params: { accountNumber: string } }
) {

    const {name} = await req.json();

    try {
        await prisma.account.update({
            where:{
                number: parseInt(params.accountNumber)
            },
            data:{
                name
            }
        });

        return NextResponse.json({
            message: "Account details Updated!"
        }, {status: 200});

    } catch (error) {
        console.log(error);
        return NextResponse.json({
            message:"Internal Server Error"
        });
    };

};


export async function DELETE({params}:{params: {accountNumber:string}}){

    try {
        await prisma.account.delete({
            where:{
                number: parseInt(params.accountNumber)
            }
        });

        return NextResponse.json({
            message: "Account Deleted"
        }, {status:200})
    } catch (error) {
        console.log(error);
        return NextResponse.json({
            message: "Internal Server Error"
        });
        
    }

}