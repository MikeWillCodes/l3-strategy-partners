"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  title: z.string().min(1, "Title is required"),
  company: z.string().min(1, "Company is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Phone number is required"),
  industry: z.string().min(1, "Industry is required"),
  erpSystem: z.string().min(1, "ERP or accounting system is required"),
  annualSpendRange: z.string().min(1, "Annual spend range is required"),
  categories: z.array(z.string()).min(1, "Select at least one category"),
  dataAvailability: z.string().min(1, "Please select data availability"),
  urgentRenewals: z.string().min(1, "Please select an option"),
  topVendors: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const annualSpendRanges = [
  "Under $10M",
  "$10M to $50M",
  "$50M to $250M",
  "$250M+"
];

const dataAvailabilityOptions = [
  "12 months",
  "18 months",
  "24 months",
  "Less than 12 months"
];

const categoryOptions = [
  "AP Recovery",
  "SaaS + Cloud Spend Recovery",
  "Telecom Recovery",
  "Freight and Parcel Recovery",
  "Contract Compliance Reviews",
  "Not sure yet"
];

const serviceCategoryMap: Record<string, string> = {
  "ap-recovery": "AP Recovery",
  "saas-cloud": "SaaS + Cloud Spend Recovery",
  "telecom": "Telecom Recovery",
  "freight-parcel": "Freight and Parcel Recovery",
  "contract-compliance": "Contract Compliance Reviews"
};

interface ContactFormProps {
  onSuccess?: () => void;
}

export function ContactForm({ onSuccess }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [supportingFile, setSupportingFile] = useState<File | null>(null);
  const searchParams = useSearchParams();

  const defaultCategories = useMemo(() => {
    const service = searchParams?.get("service");
    if (!service) {
      return [];
    }
    const mapped = serviceCategoryMap[service];
    return mapped ? [mapped] : [];
  }, [searchParams]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      title: "",
      company: "",
      email: "",
      phone: "",
      industry: "",
      erpSystem: "",
      annualSpendRange: "",
      categories: [],
      dataAvailability: "",
      urgentRenewals: "",
      topVendors: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (defaultCategories.length > 0) {
      form.setValue("categories", defaultCategories, { shouldValidate: true });
    }
  }, [defaultCategories, form]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("title", data.title);
      formData.append("company", data.company);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("industry", data.industry);
      formData.append("erpSystem", data.erpSystem);
      formData.append("annualSpendRange", data.annualSpendRange);
      data.categories.forEach((category) => formData.append("categories", category));
      formData.append("dataAvailability", data.dataAvailability);
      formData.append("urgentRenewals", data.urgentRenewals);
      if (data.topVendors) {
        formData.append("topVendors", data.topVendors);
      }
      if (data.notes) {
        formData.append("notes", data.notes);
      }
      if (supportingFile) {
        formData.append("attachment", supportingFile);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
        setSupportingFile(null);
        onSuccess?.();
      } else {
        const errorResponse = await response.json().catch(() => null);
        throw new Error(errorResponse?.message || "Submission failed");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitError("We could not submit your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="card card-padding text-center"
      >
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold text-text mb-2">Request received</h3>
        <p className="text-muted mb-4">
          We will review your details and respond within 24 hours with next steps.
        </p>
        <p className="text-sm text-white/70 mb-6">
          You will also receive a confirmation email with a summary of your request.
        </p>
        <Button 
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="border-white/20 hover:bg-white/5"
        >
          Send Another Request
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card card-padding"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Name and Title */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Jordan Lee" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Title</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Chief Financial Officer" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>

          {/* Company and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Company</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Acme Corp" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Work Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      placeholder="jordan@company.com" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>

          {/* Phone and Industry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Phone</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="(555) 555-0123" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Industry</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Manufacturing, Healthcare, Energy" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>

          {/* ERP and Spend Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="erpSystem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">ERP or accounting system</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="NetSuite, SAP, Oracle, QuickBooks" 
                      {...field} 
                      className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="annualSpendRange"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Annual spend range</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-input border-white/10 text-white text-lg py-3 rounded-lg">
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-zinc-900 border-white/10 shadow-lg">
                      {annualSpendRanges.map((range) => (
                        <SelectItem key={range} value={range} className="text-white hover:bg-white/10 focus:bg-white/10">
                          {range}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>

          {/* Categories */}
          <FormField
            control={form.control}
            name="categories"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white text-lg font-medium">Categories of interest</FormLabel>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {categoryOptions.map((option) => (
                    <label
                      key={option}
                      className="flex items-center gap-2 text-white/85 text-sm bg-input border border-white/10 rounded-lg px-3 py-2"
                    >
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-primary"
                        checked={field.value?.includes(option)}
                        onChange={(event) => {
                          const isChecked = event.target.checked;
                          const updated = isChecked
                            ? [...field.value, option]
                            : field.value.filter((value) => value !== option);
                          field.onChange(updated);
                        }}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />

          {/* Data Availability and Renewals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="dataAvailability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Data availability</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-input border-white/10 text-white text-lg py-3 rounded-lg">
                        <SelectValue placeholder="Select availability" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-zinc-900 border-white/10 shadow-lg">
                      {dataAvailabilityOptions.map((option) => (
                        <SelectItem key={option} value={option} className="text-white hover:bg-white/10 focus:bg-white/10">
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="urgentRenewals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white text-lg font-medium">Urgent renewals in next 60 days?</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-input border-white/10 text-white text-lg py-3 rounded-lg">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-zinc-900 border-white/10 shadow-lg">
                      {["Yes", "No", "Not sure"].map((option) => (
                        <SelectItem key={option} value={option} className="text-white hover:bg-white/10 focus:bg-white/10">
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>

          {/* Top Vendors */}
          <FormField
            control={form.control}
            name="topVendors"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white text-lg font-medium">Top vendors</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="List top vendors and categories"
                    rows={3}
                    {...field} 
                    className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg resize-none"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Notes */}
          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white text-lg font-medium">Anything else we should know?</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Optional context, timelines, or goals"
                    rows={3}
                    {...field} 
                    className="bg-input border-white/10 text-white placeholder:text-white/60 text-lg py-3 rounded-lg resize-none"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Optional Upload */}
          <div>
            <FormLabel className="text-white text-lg font-medium">Optional upload</FormLabel>
            <input
              type="file"
              accept=".pdf,.xlsx,.xls,.csv,.doc,.docx"
              onChange={(event) => {
                const file = event.target.files?.[0] || null;
                setSupportingFile(file);
              }}
              className="mt-2 block w-full text-sm text-white/85 file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-black hover:file:bg-primary/90"
            />
            <p className="text-xs text-white/60 mt-2">Upload a sample report or vendor list. Max 10MB.</p>
          </div>

          {submitError && (
            <p className="text-red-400 text-sm">{submitError}</p>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            size="lg"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Sending...
              </>
            ) : (
              <>
                Get a Recovery Estimate
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
