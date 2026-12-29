"use client";

import { useState } from "react";
import { type Control, Controller, type FieldValues, type Path } from "react-hook-form";
import { EyeClosedIcon } from "@/components/ui/eye-closed-icon";
import { EyeIcon } from "@/components/ui/eye-icon";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

type AuthInputGroupProps<T extends FieldValues> = {
	name: Path<T>;
	control: Control<T>;
	placeholder: string;
	type: React.HTMLInputTypeAttribute;
	label: string;
	maxLength: number;
};

export default function AuthInputGroup<T extends FieldValues>(props: AuthInputGroupProps<T>) {
	const [showPassword, setShowPassword] = useState<boolean>(false);
	const isPassword = props.type === "password";
	const inputType = isPassword && showPassword ? "text" : props.type;
	const IconPassword = showPassword ? EyeIcon : EyeClosedIcon;
	return (
		<Controller
			name={props.name}
			control={props.control}
			render={({ field, fieldState }) => (
				<Field
					data-invalid={fieldState.invalid}
					className="px-1 gap-2"
				>
					<FieldLabel
						className="text-foreground"
						htmlFor={field.name}
					>
						{props.label}
					</FieldLabel>
					<InputGroup className="h-13 px-1">
						<InputGroupInput
							{...field}
							id={field.name}
							aria-invalid={fieldState.invalid}
							type={inputType}
							maxLength={props.maxLength}
							autoComplete="on"
							placeholder={props.placeholder}
							className={cn(isPassword ? "rounded-l-md" : "rounded-md")}
						/>
						{isPassword && (
							<InputGroupAddon
								align="inline-end"
								className="px-2"
							>
								<IconPassword
									className="cursor-pointer text-muted-foreground bg-transparent"
									size={20}
									onClick={() => setShowPassword(!showPassword)}
									onMouseDown={(e) => e.preventDefault()}
								/>
							</InputGroupAddon>
						)}
					</InputGroup>

					<div className="flex justify-between items-center">
						<div>
							{fieldState.invalid && (
								<FieldError
									errors={[fieldState.error]}
									className="transition-all"
								/>
							)}
						</div>
						<span className="text-xs text-muted-foreground">
							{field.value.length}/{props.maxLength}
						</span>
					</div>
				</Field>
			)}
		/>
	);
}
