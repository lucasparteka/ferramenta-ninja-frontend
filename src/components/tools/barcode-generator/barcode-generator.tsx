"use client";

import { StatusBar } from "@/components/shared/status-bar";
import { BarcodeFormatGrid } from "./barcode-format-grid";
import { BarcodeOptionsPanel } from "./barcode-options-panel";
import { BarcodePreview } from "./barcode-preview";
import { BarcodeToolbar } from "./barcode-toolbar";
import { useBarcodeGenerator } from "./use-barcode-generator";

export function BarcodeGenerator() {
	const {
		format,
		value,
		displayValue,
		height,
		quietZone,
		transparentBg,
		highRes,
		barColor,
		generated,
		error,
		svgRef,
		currentFormat,
		stats,
		validationInfo,
		FORMATS,
		handleGenerate,
		handleDownloadSvg,
		handleDownloadPng,
		handleCopySvg,
		handleFormatChange,
		handleValueChange,
		handleHeightChange,
		handleDisplayValueChange,
		handleQuietZoneChange,
		handleTransparentBgChange,
		handleHighResChange,
		handleBarColorChange,
		handleClear,
	} = useBarcodeGenerator();

	return (
		<div className="flex flex-col gap-3.5">
			<BarcodeToolbar
				format={format}
				height={height}
				displayValue={displayValue}
				quietZone={quietZone}
				transparentBg={transparentBg}
				highRes={highRes}
				barColor={barColor}
				generated={generated}
				FORMATS={FORMATS}
				onFormatChange={handleFormatChange}
				onHeightChange={handleHeightChange}
				onDisplayValueChange={handleDisplayValueChange}
				onQuietZoneChange={handleQuietZoneChange}
				onTransparentBgChange={handleTransparentBgChange}
				onHighResChange={handleHighResChange}
				onBarColorChange={handleBarColorChange}
				onClear={handleClear}
				onCopySvg={handleCopySvg}
				onDownloadSvg={handleDownloadSvg}
				onDownloadPng={handleDownloadPng}
				onGenerate={handleGenerate}
			/>

			<div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.4fr_1fr]">
				<BarcodePreview
					svgRef={svgRef}
					generated={generated}
					error={error}
					transparentBg={transparentBg}
				/>
				<BarcodeOptionsPanel
					format={format}
					value={value}
					displayValue={displayValue}
					height={height}
					quietZone={quietZone}
					transparentBg={transparentBg}
					highRes={highRes}
					barColor={barColor}
					validationInfo={validationInfo}
					currentFormat={currentFormat}
					FORMATS={FORMATS}
					onFormatChange={handleFormatChange}
					onValueChange={handleValueChange}
					onHeightChange={handleHeightChange}
					onDisplayValueChange={handleDisplayValueChange}
					onQuietZoneChange={handleQuietZoneChange}
					onTransparentBgChange={handleTransparentBgChange}
					onHighResChange={handleHighResChange}
					onBarColorChange={handleBarColorChange}
				/>
			</div>

			<BarcodeFormatGrid
				formats={FORMATS}
				activeFormat={format}
				onFormatChange={handleFormatChange}
				onSampleSelect={handleValueChange}
			/>

			<StatusBar
				className="rounded-[10px] border border-border"
				items={[
					{
						label: "Formato",
						value: currentFormat?.label ?? "",
						mono: false,
					},
					{
						label: "Tipo",
						value: stats.tipo,
						mono: false,
					},
					{
						label: "Tamanho",
						value: stats.tamanho,
						mono: false,
					},
					{
						label: "Validação",
						value: validationInfo.valid ? "Válido" : "Inválido",
						variant: validationInfo.valid ? "success" : "warning",
						mono: false,
					},
				]}
			/>
		</div>
	);
}
