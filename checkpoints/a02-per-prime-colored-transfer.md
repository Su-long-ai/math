# A02 checkpoint — per-prime heavy colored-switch transfer

**CLAIM — PROVED.** On an actual dyadic band
\[
\lambda n\le |F|<2\lambda n
\]
contributing at least \(n^{5+\delta}\), take the standard first-prime scale
\[
p\asymp \lambda^4n^2/D
\]
and heavy threshold
\[
L=\lambda^4n^{1+\delta/2}.
\]

The original one-prime Parseval proof strengthens as follows:

1. all but an \(o(1)\) fraction of usable first primes individually carry
   \[
   H_p\gg\lambda^4n^2
   \]
   heavy four-distinct outputs;
2. the total number of \((p,t)\) heavy-level color cells is
   \[
   \ll n^4/L;
   \]
3. therefore the same-prime, same-exact-level ordered pair mass satisfies
   \[
   \boxed{
   T_{\rm col}
   \gg
   \lambda^{20}n^{5+\delta/2}/(D^2\log^2n).
   }
   \]

For fixed-ratio amplitude this is
\[
n^{5+\delta/2-o(1)}.
\]
After A05's \(M^\eta n^5\) shared-endpoint deletion, the fixed-ratio branch
still contains the same power-scale mass of eight-root-distinct colored
cross-switches.

A03's exact centered-value fibre
\[
N_{\rm same}(W)\ll M^\eta n^4
\]
then forces
\[
n^{1+\delta/2-o(1)}
\]
distinct exact centered values on the colored family.

**BOUNDARY.** If \(\lambda=n^{-\theta}\), the colored-pair exponent is
\[
5+\delta/2-20\theta.
\]
The present transfer remains above the shared-endpoint fifth scale only for
\[
\theta<\delta/40
\]
up to subpower margins.

**IMPACT.** The colored-switch **mass-transfer** problem is closed on the
fixed-ratio branch.  The remaining issue is purely modular: can the many
exact centered values collapse into too few residues modulo their own
assigned first-prime colors?

**FILES.**
- \`notes/a02-per-prime-heavy-colored-transfer.md\`
- \`experiments/a02_colored_transfer_exponents.py\`

**NEXT.** Bound the assigned-prime residue energy of the centered label on
this colored family.  Use the fact that prime colors are tied to exact scalar
levels; do not replace them by auxiliary independent moduli.
