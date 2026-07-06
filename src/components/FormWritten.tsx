"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useRouter } from 'next/navigation';
import { saveFormData } from '@/lib/storage';

const formSchema = z.object({
  name: z.string().min(2, "Introduce tu nombre completo"),
  email: z.string().email("Email no válido"),
  phone: z.string().optional(),
  ageRange: z.enum(['18-24', '25-34', '35-44', '45-54', '55-64', '65+'], { required_error: "Selecciona tu rango de edad" }),
  preferredLanguage: z.enum(['Español', 'Árabe', 'Francés', 'Inglés', 'Rumano', 'Ucraniano', 'Portugués', 'Otro'], { required_error: "Selecciona un idioma" }),
  currentMunicipality: z.string().min(2, "Introduce tu municipio"),
  currentProvince: z.string().min(2, "Introduce tu provincia"),
  desiredLocation: z.string().min(2, "Introduce la zona deseada"),
  operationType: z.enum(['comprar', 'alquilar', 'alquiler con opción a compra', 'cooperativa', 'vivienda asequible', 'no lo sé']),
  maxRentBudget: z.coerce.number().optional(),
  maxPurchaseBudget: z.coerce.number().optional(),
  housingType: z.enum(['piso', 'casa', 'chalet', 'ático', 'loft', 'estudio', 'otro']),
  numberOfRooms: z.coerce.number().optional(),
  numberOfOccupants: z.coerce.number().min(1, "Mínimo 1 persona"),
  moveInTimeframe: z.enum(['menos de 3 meses', '3-6 meses', '6-12 meses', 'más de 1 año', 'no lo sé']),
  mainProblem: z.string().min(5, "Cuéntanos brevemente el problema"),
  receiveNotifications: z.boolean().default(false),
  gdprConsent: z.boolean().refine(val => val === true, "Debes aceptar el tratamiento de datos")
});

export default function FormWritten({ onCancel }: { onCancel: () => void }) {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      receiveNotifications: false,
      gdprConsent: false,
    }
  });

  const operationType = form.watch("operationType");

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    saveFormData(data);
    router.push('/registro/resumen');
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
        <CardTitle className="text-2xl">Registro de Demanda</CardTitle>
      </CardHeader>
      <CardContent className="pt-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej. Juan Pérez" {...field} className="h-12" />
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
                    <FormLabel>Correo electrónico</FormLabel>
                    <FormControl>
                      <Input placeholder="juan@ejemplo.com" {...field} className="h-12" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Teléfono (opcional)</FormLabel>
                    <FormControl>
                      <Input placeholder="600 000 000" {...field} className="h-12" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ageRange"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rango de edad</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Selecciona" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {['18-24', '25-34', '35-44', '45-54', '55-64', '65+'].map(age => (
                          <SelectItem key={age} value={age}>{age}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t pt-8 space-y-6">
              <h3 className="font-bold text-lg text-primary">Idioma y Ubicación</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="preferredLanguage"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Idioma preferido para recibir información</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Selecciona un idioma" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['Español', 'Árabe', 'Francés', 'Inglés', 'Rumano', 'Ucraniano', 'Portugués', 'Otro'].map(lang => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentMunicipality"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Municipio actual</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej. Madrid" {...field} className="h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentProvince"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Provincia actual</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej. Madrid" {...field} className="h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="desiredLocation"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Municipio o zona donde quieres vivir</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej. Pozuelo de Alarcón o Zona Centro" {...field} className="h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="border-t pt-8 space-y-6">
              <h3 className="font-bold text-lg text-primary">Detalles de la Operación</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="operationType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de operación</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Selecciona" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['comprar', 'alquilar', 'alquiler con opción a compra', 'cooperativa', 'vivienda asequible', 'no lo sé'].map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {(operationType === 'alquilar' || operationType === 'alquiler con opción a compra') && (
                  <FormField
                    control={form.control}
                    name="maxRentBudget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Presupuesto mensual máx (€)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} className="h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {(operationType === 'comprar' || operationType === 'cooperativa') && (
                  <FormField
                    control={form.control}
                    name="maxPurchaseBudget"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Presupuesto compra máx (€)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} className="h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            </div>

            <div className="border-t pt-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="housingType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de vivienda</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Selecciona" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['piso', 'casa', 'chalet', 'ático', 'loft', 'estudio', 'otro'].map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="numberOfRooms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Habitaciones (aprox)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} className="h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="numberOfOccupants"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nº ocupantes</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} className="h-12" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="moveInTimeframe"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plazo de mudanza</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Selecciona" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['menos de 3 meses', '3-6 meses', '6-12 meses', 'más de 1 año', 'no lo sé'].map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="mainProblem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Principal problema de acceso</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej. Precios altos, falta de oferta..." {...field} className="h-12" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t pt-8 space-y-4">
              <FormField
                control={form.control}
                name="receiveNotifications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Quiero recibir avisos y novedades de Monitor Vivienda España
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gdprConsent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-destructive font-bold">
                        Acepto el tratamiento de mis datos según el RGPD *
                      </FormLabel>
                      <FormDescription>
                        Sus datos serán tratados para el análisis de demanda habitacional vinculada a Monitor 9.0.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button type="submit" size="lg" className="flex-1 text-lg h-14 rounded-full shadow-lg">Enviar Registro</Button>
              <Button type="button" variant="outline" size="lg" className="sm:w-32 h-14 rounded-full" onClick={onCancel}>Cancelar</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
