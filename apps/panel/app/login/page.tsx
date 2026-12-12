import { getT, getTheme, WHC_LINKS, WHC_THEME } from "@/lib/panel";
import { LoginLogo } from "@/components/LoginLogo";
import { WhcThemeChooser } from "@/components/WhcChrome";
import { loginAction } from "./actions";

/**
 * The login screen in the PHP template's structure
 * (web/templates/pages/login/): centered .login block, logo,
 * "Welcome to <APP_NAME>", labelled .form-control fields and a
 * .button submit. One form instead of PHP's two steps (username,
 * then password) — the flow difference is ours by design (D3).
 *
 * Under the webhostingcoop theme the same structure carries the WHC
 * brand: wordmark, "Welcome to WebHosting.coop", cross-site footer
 * links and the preset chooser (the gradient/card treatment lives in
 * webhostingcoop.css + the html.whc-panel scope in globals.css).
 */
export default async function LoginPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	const params = await searchParams;
	const t = await getT();
	const whc = (await getTheme()) === WHC_THEME;
	return (
		<div className="login">
			<LoginLogo />
			<form action={loginAction}>
				<h1 className="login-title">{t("Welcome to %s", whc ? "WebHosting.coop" : "HestiaCP")}</h1>
				{params.error ? <p className="error">{t("Invalid username or password")}</p> : null}
				<div className="u-mb20">
					<label htmlFor="user" className="form-label">
						{t("Username")}
					</label>
					<input id="user" name="user" className="form-control" autoComplete="username" required />
				</div>
				<div className="u-mb20">
					<label htmlFor="secret" className="form-label">
						{t("Password")}
					</label>
					<input
						id="secret"
						name="secret"
						type="password"
						className="form-control"
						autoComplete="current-password"
						required
					/>
				</div>
				<button type="submit" className="button">
					<i className="fas fa-right-to-bracket"></i>
					{t("Log in")}
				</button>
				<a className="login-form-link" href="/reset">
					{t("Forgot Password")}
				</a>
				{whc ? (
					<div className="whc-login-footer">
						<p className="whc-login-links">
							{WHC_LINKS.map(([label, href], i) => (
								<span key={href}>
									{i > 0 ? " · " : null}
									<a href={href} target="_blank" rel="noopener">
										{label}
									</a>
								</span>
							))}
						</p>
						<WhcThemeChooser className="whc-login-chooser" />
					</div>
				) : null}
			</form>
		</div>
	);
}
