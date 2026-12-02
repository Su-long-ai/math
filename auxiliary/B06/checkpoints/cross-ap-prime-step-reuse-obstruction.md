# B06 checkpoint: exact cross-AP repetition obstruction

**Status:** one exact negative control delivered; global B06 target remains OPEN.

## Claim and scope

For \(P(X)=X^3\), \(q=n\), roots of height \(O(n^2)\), and a pre-specified menu of distinct length-\(n\) APs with prime steps in \([n^3,n^4]\), a single actual chord score can occur in
\[
J=\pi(n^4)-\pi(n^3)\sim n^4/(4\log n)
\]
different AP labels. Thus a label-summed role has multiplicity \(J\) on one actual chord and positive fourth energy at least \(J^4\), exceeding \(J^3n^3\) by \(J/n^3\asymp n/\log n\).

## Exact witness

Take \(y=n^2,x=2n^2\). Then \(x-y=qn\), both endpoints are at most \(2n^2\), and
\[
d_0=(x^3-y^3)/q=7n^5.
\]
For every prime \(n^3\le\ell\le n^4\), take
\[
I_\ell=d_0+\ell\{0,\ldots,n-1\}.
\]
All APs are distinct, prime-step, length \(n\), and contained in \([7n^5,8n^5]\). They all contain \(d_0\) at index zero. A root set of size \(n\) can be padded with \(1,\ldots,n-2\).

## Consequence and caveat

The witness refutes a \(J^3L^3\) argument for **label-summed** roles unless cross-AP repetition is paid: the same endpoint weight appears \(J\) times with the same phase, and the positive majorant has \(E_+\ge J^4|w_e|^4\). It does not refute a **deduplicated union** estimate, and it does not rule out cancellation between distinct endpoints sharing one score in the original signed expression.

Use the realized-score overlap statistic
\[
\mathfrak O_{\mathcal D}=\sum_{v\in\mathcal D}\mu(v)^2
=\sum_{\ell,\ell'}|\mathcal D\cap I_\ell\cap I_{\ell'}|.
\]
With exact score fibres \(r(v)\ll n^\eta\), a safe positive bound is
\[
E_+\ll n^{4\eta}(JL)^2\mathfrak O_{\mathcal D}.
\]
For disjoint realized-score support, \(\mathfrak O_{\mathcal D}\le JL\), recovering \(J^3L^3\).

## Exact regression

auxiliary/B06/experiments/cross_ap_prime_step_reuse.py checks:
- the exact normalized score and root-height conditions;
- distinct prime steps and the strict \(n^{11/5}<\ell\le n^4\) range;
- positivity and the common score in every AP;
- \(J>n^3\) on several finite instances, so \(J^4>J^3n^3\);
- the exact one-score convolution lower bound.

Finite checks validate the construction, not the prime number theorem or a global asymptotic theorem.

## Next active subclaim

Inspect the actual mainline AP menu-generation rule and decide whether it sums AP labels or takes a union. If it sums labels, derive a structural upper bound for \(\mathfrak O_{\mathcal D}\) from the generation rule. If it takes a union, this obstruction is bypassed and the next task is a strict saving for the genuinely noncentral prime-power sector. Do not claim B06 or the main scalar eighth is closed.
