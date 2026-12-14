import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Printer } from 'lucide-react';

import { useDeviceType } from '@/shared/lib/hooks';
import { Button } from '@/shared/ui';

import { SOCIAL_BUTTONS } from '../model';

const SocialButtons = SOCIAL_BUTTONS.map(({ id, icon: Icon, href }) => (
	<Button
		key={id}
		centerIcon={<Icon className="size-5 md:size-7" />}
		className="rounded-full p-4 shadow-(--shadow)"
		href={href}
		rel="noopener noreferrer"
		target="_blank"
		variant="outline"
	/>
));

export const TabHome = () => {
	const device = useDeviceType();

	const [isDownloadOpen, setIsDownloadOpen] = useState(false);
	const downloadRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isDownloadOpen) return;

		const handleOutsideClick = (event: PointerEvent) => {
			if (!downloadRef.current?.contains(event.target as Node)) setIsDownloadOpen(false);
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsDownloadOpen(false);
		};

		document.addEventListener('pointerdown', handleOutsideClick);
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('pointerdown', handleOutsideClick);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [isDownloadOpen]);

	const handleDownload = () => {
		const link = document.createElement('a');
		link.href = '/resume.jpg';
		link.download = 'Letunov_Evgeniy_Fullstack_Developer_CV.jpg';
		link.click();

		setIsDownloadOpen(false);
	};

	const handlePrint = () => {
		const pdfUrl = '/resume.pdf';
		const iframe = document.createElement('iframe');
		iframe.style.display = 'none';
		iframe.src = pdfUrl;
		iframe.onload = () => iframe.contentWindow?.print();
		document.body.appendChild(iframe);
	};

	return (
		<>
			<div className="flex flex-1 flex-col items-center justify-center gap-4 select-none">
				<h1 className="text-4xl font-semibold tracking-widest md:text-5xl md:tracking-[0.2em] xl:text-6xl">
					L E T U N O V
				</h1>
				<h2 className="text-xl text-(--color-tertiary) md:text-2xl xl:text-3xl">Software Developer</h2>
				<div className="h-1 w-32 animate-pulse rounded-full bg-linear-to-r from-(--accent-secondary-hover) to-(--accent-secondary)" />
				<h2 className="text-xl text-(--color-tertiary) md:text-2xl xl:text-3xl">
					Fullstack <span className="font-sans text-(--accent-secondary)/70 opacity-70">&</span> 1C
					Development
				</h2>
				<div className="flex gap-2 md:gap-4 xl:gap-6">{SocialButtons}</div>
			</div>
			<div className="flex justify-between gap-2 lg:gap-4">
				<div ref={downloadRef} className="relative w-full lg:max-w-56">
					{isDownloadOpen && (
						<div className="absolute bottom-full left-0 z-20 mb-2 flex min-w-full flex-col gap-1 rounded-xl bg-(--bg-secondary) p-2 shadow-(--shadow)">
							<Button
								className="cursor-not-allowed rounded-lg px-2 py-1.5 text-left opacity-80"
								leftIcon={<FileText className="size-5 shrink-0 text-[#F59E0B]" />}
								rightIcon={<Download className="ml-auto size-4 shrink-0" />}
								type="button"
								variant="custom"
							>
								<span className="trim w-full text-sm whitespace-nowrap">Программист 1С (cкоро)</span>
							</Button>
							<Button
								className="rounded-lg px-2 py-1.5 text-left hover:bg-(--tone-hover)"
								leftIcon={<FileText className="size-5 shrink-0 text-[#10B981]" />}
								rightIcon={<Download className="ml-auto size-4 shrink-0" />}
								type="button"
								variant="custom"
								onClick={handleDownload}
							>
								<span className="trim w-full text-sm whitespace-nowrap">Fullstack-разработчик</span>
							</Button>
						</div>
					)}
					<Button
						aria-expanded={isDownloadOpen}
						className="w-full text-sm leading-4 shadow-(--shadow) md:px-4 md:text-base md:leading-normal"
						leftIcon={device === 'desktop' && <Download className="size-4" />}
						variant="outline"
						onClick={() => setIsDownloadOpen((prev) => !prev)}
					>
						Скачать резюме
					</Button>
				</div>
				<Button
					className="w-full text-sm leading-4 shadow-(--shadow) md:px-4 md:text-base md:leading-normal lg:max-w-56"
					leftIcon={device === 'desktop' && <Printer className="size-4" />}
					variant="outline"
					onClick={handlePrint}
				>
					Распечатать резюме
				</Button>
			</div>
		</>
	);
};
