"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
    email: z.string().email({ message: "Email inválido." }),
    phone: z.string().min(10, { message: "Número de teléfono inválido." }),
    company: z.string().min(2, { message: "Ingrese el nombre de su empresa." }),
    product: z.string().optional(),
    message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres." }),
});

export function ContactForm() {
    const searchParams = useSearchParams();
    const interestedProduct = searchParams.get("product") || "";
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            company: "",
            product: interestedProduct,
            message: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log("Form Values:", values);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
            form.reset();
        }, 1000);
    }

    if (isSubmitted) {
        return (
            <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center space-y-4">
                <div className="flex justify-center">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-900">¡Mensaje Enviado!</h3>
                <p className="text-green-700">
                    Hemos recibido su solicitud correctamente. Un ingeniero especializado se pondrá en contacto con usted en breve.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="border-green-300 hover:bg-green-100">
                    Enviar otro mensaje
                </Button>
            </div>
        );
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nombre Completo</FormLabel>
                                <FormControl>
                                    <Input placeholder="Juan Pérez" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Correo Electrónico Corporativo</FormLabel>
                                <FormControl>
                                    <Input placeholder="juan@empresa.com" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Teléfono / Móvil</FormLabel>
                                <FormControl>
                                    <Input placeholder="+52 55..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Empresa</FormLabel>
                                <FormControl>
                                    <Input placeholder="Manufacturas de México S.A." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="product"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Equipo de Interés (Opcional)</FormLabel>
                            <FormControl>
                                <Input placeholder="Ej: Micrómetro Serie MDC..." {...field} />
                            </FormControl>
                            <FormDescription>
                                Especifique el modelo si requiere una cotización directa.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Mensaje / Requerimientos</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Describa brevemente su aplicación o duda técnica..."
                                    className="min-h-[120px] resize-none"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" size="lg" className="w-full md:w-auto px-12" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? "Enviando..." : (
                        <>
                            <Send className="mr-2 h-4 w-4" />
                            Enviar Solicitud
                        </>
                    )}
                </Button>
            </form>
        </Form>
    );
}
