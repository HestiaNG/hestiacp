import { getTheme, WHC_THEME } from "@/lib/panel";

/**
 * Logo block atop the unauthenticated screens (login, 2FA, reset):
 * the WHC wordmark under the webhostingcoop theme, Hestia's mark
 * otherwise. Server component — the theme comes from the system
 * config pre-login (lib/panel.ts getTheme).
 */
export async function LoginLogo() {
	const whc = (await getTheme()) === WHC_THEME;
	return (
		<a href="/" className="u-block u-mb40">
			{whc ? (
				<>
					{/* Light-card wordmark; below 480px the card is
					    transparent on the brand gradient, so the white
					    variant takes over (globals.css toggles). */}
					<img
						src="/images/whc-logo.svg"
						alt="WebHosting.coop"
						width="235"
						height="59"
						className="whc-login-logo whc-login-logo-on-light"
					/>
					<img
						src="/images/whc-logo-header.svg"
						alt=""
						aria-hidden="true"
						width="235"
						height="59"
						className="whc-login-logo whc-login-logo-on-dark"
					/>
				</>
			) : (
				<img src="/images/logo.svg" alt="HestiaCP" width="100" height="120" />
			)}
		</a>
	);
}
