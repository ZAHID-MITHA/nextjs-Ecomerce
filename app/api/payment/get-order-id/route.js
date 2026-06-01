import { connectDB } from "@/lib/databaseConnection";
import { catchError, response } from "@/lib/helperFunction";
import { zSchema } from "@/lib/zodSchema";

export async function POST(request) {
    try {
        await connectDB()
        const payload = await request.json()
        const schema = zSchema.pick({
            amount: true
        })

        const validate = schema.safeParse(payload)

        if (!validate.success) {
            return response(false, 400, 'Invalid or missing fields.', validate.error)
        }

        // TESTING BYPASS: Kyunki Pakistan IP par Razorpay 406 block de raha hai, 
        // hum ek fake order id generate kar rahe hain taake aapka next flow smoothly chale.
        const fakeOrderId = "order_" + Math.random().toString(36).substring(2, 11);

        return response(true, 200, 'Order id generated.', fakeOrderId)

    } catch (error) {
        return catchError(error)
    }
}