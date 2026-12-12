# Mixed physical modulus consumes every fixed-degree modular digit chart

**Proved on a concrete subclass, not the unrestricted eighth-moment bound.** This extends the [arbitrary-step curved chart supplier](original-curved-chart-power-defect-supplier.md) to *all* defining coefficients of an Erdős–Turán rotation. The stronger conclusion also covers a single polynomial residue digit of any fixed degree \(\ge2\), not only the quadratic permutations.

Let \(p\to\infty\) through primes, \(\mathcal P\in\mathbb F_p[T]\) have fixed degree \(d\ge2\) and nonzero leading coefficient \(a\), and let \(\lambda\ge1\) be a fixed integer. Write \([\,\cdot\,]_p\) for the representative in \([0,p-1]\). The actual raw alphabet is
\[
 A=\{\,\lambda p j+[\mathcal P(j)]_p: 0\le j<p\,\}.
\]
It has \(p\) distinct raw roots and height \(O(p^2)\); \(\mathcal P\) need not be injective. Let \(f\) be a fixed integral cubic. If \(Y\) is an integer set of polynomial height with \(|Y|=p^{b+o(1)}\) and \(|Y+Y|\le p^{o(1)}|Y|\), \(0\le b<3\), then **no** translate of \(Y\) or \(-Y\) contains the actual scores of \(p^{1-o(1)}\) roots of \(A\). More quantitatively, the number of those actual roots \(X\) obeys
\[
               |X|\le p^{\,1-(3-b)/(3d\,2^{3d-1})+o(1)}.              \tag{1}
\]
The constants and interpretation of \(o(1)\) may depend on the fixed \(d,f,\lambda,b\) and the polynomial-height exponents. There is no small-coefficient assumption on \(a,\mathcal P\); nor is \(Y\) assumed supplied independently of the subclass.

## 1. A cheap product of two powers, even with a prescribed first stage

Write \(\gamma=3/5\). For \(b\le 3\gamma\), the actual binary-score divisor bound gives \(|X|^2\le p^{o(1)}|Y+Y|\): after the affine depression, any noncentral score has divisor-many representations on the whole root range, and the central score has at most \(3|X|\). This already implies (1). Hence consider \(3\gamma<b<3\).

In the interval \([p^\gamma,2p^\gamma]\), choose a positive **integer** \(r\) in the multiplicative coset \(a(\mathbb F_p^\times)^d\) with
\[
                    |Y\bmod r^3|\ge p^{3\gamma-o(1)}.                 \tag{2}
\]
We use the [typical integer power projection](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md). The coset contains a fixed positive fraction of this interval, uniformly in \(a\): expand its indicator using the at most \(d\) multiplicative characters trivial on \(d\)th powers. For each nonprincipal character, discrete Fourier completion gives an interval sum \(O(\sqrt p\log p)\): the nonzero Gauss sums have modulus \(\sqrt p\), and the normalized sum of absolute Fourier coefficients of an interval is \(O(\log p)\) by the geometric-series bound. Since \(\gamma>1/2\), this error is little-oh of the interval length. Thus we can take (2) at the required coset, without a distribution assertion for primes in that coset.

Choose a largest genuine fibre \(Y_0\subset Y\) at one \(r^3\) residue \(a_0\), and form \(Z=(Y_0-a_0)/r^3\) in the **actual integers**. Its size is \(\ge p^{b-3\gamma-o(1)}\). Adding one representative of each \(Y\bmod r^3\) class to \(Y_0+Y_0\) yields disjoint translates in \(3Y\); hence \(|2Z|\le p^{b-3\gamma+o(1)}\), \(|Z|=p^{b-3\gamma+o(1)}\), and \(Z\) has subpower doubling and polynomial height. The [one cheap integer power](https://github.com/Su-long-ai/math/blob/4beadcbca91d35538a0001db9ce9a0343ba31c78/checkpoints/original-entropy-interpolation-cheap-power-moduli.md) then gives a same-core integer
\[
 q=p^{(b-3\gamma)/(3d)+o(1)}, \qquad
                    |Z\bmod q^{3d}|\ge p^{b-3\gamma-o(1)} .             \tag{3}
\]
Combining one representative from each of the \(r^3\) classes of \(Y\) with one true member of \(Y_0\) above each normalized \(q^{3d}\) class gives \(p^{b-o(1)}\) distinct residues modulo \(r^3 q^{3d}\) genuinely represented inside \(2Y\). There is no coprimality assumption: first reduce modulo \(r^3\), then divide the remaining difference by \(r^3\) and reduce modulo \(q^{3d}\). Translations of these representatives by the true multiples in any \(L Y-L Y\) are disjoint, and their union is contained in \((L+2)Y-LY\). Thus, for every fixed \(L\),
\[
              \#\big((LY-LY)\cap r^3q^{3d}\mathbb Z\big)\le p^{o(1)}.    \tag{4}
\]
The argument is a two-stage modulus selection with a conditional low-doubling fibre. Optimal projections of the two unconditioned marginal sets alone would not prove the needed product projection.

## 2. The real lift at exactly that mixed modulus

Choose \(u\in\{1,\ldots,p-1\}\) with \(a u^d\equiv r\bmod p\), and set \(j=[u t]_p\); the change of index is an actual permutation. Let \(\mathcal P_r(t)\in\mathbb Z[t]\) be a lift of \(\mathcal P(u t)\bmod p\) with genuine leading coefficient \(r\). All lower coefficients may be taken as canonical representatives. On every true index the exact identity is
\[
 x_{[ut]_p}
   =\lambda p u t+\mathcal P_r(t)
       -\lambda p^2\lfloor ut/p\rfloor
       -p\lfloor \mathcal P_r(t)/p\rfloor.                            \tag{5}
\]
Use true blocks of width \(B=\lfloor(p/r)^{1/d}\rfloor\). On a block the first floor is within 1 of an affine function; the second within 2 of the degree-\((d-1)\) Taylor polynomial of \(\mathcal P_r(t)/p\) at the block start (the omitted term is \(r(t-t_0)^d/p\)). Since \(d\ge2\), both are degree at most \(d-1\) approximants. Thus the fixed floor-digit lift in the preceding checkpoint works with a constant modulus for their exact Boolean digits. It only used degree \(<d\) approximation on each block to kill \(d\)th differences; global control of second derivatives is not needed for this application.

Split each block into \(q\) true index classes, using **the same \(q\) in (3)**. Put
\[
     H=\lceil B/q\rceil=p^{(3-b)/(3d)+o(1)}.
\]
The total slot capacity remains \(O(p)\), so one true chart has density \(\gg |X|/p\). On its integer group graph the \(3d\)-fold differences are exactly
\[
       \Delta^{3d} f(x)=a_f r^3(3d)!\ q^{3d}\prod h_i, \qquad
       \Delta^{3d}x=\Delta^{3d}x^2=0 .
\]
For a power-large margin \((|X|/p)^{2^{3d-1}}H\gg p^c\), the nondegenerate count and divisor argument of the preceding checkpoint supply at least
\[
               H^{3d}(|X|/p)^{2^{3d}}p^{-o(1)}
\]
distinct nonzero true multiples of \(r^3q^{3d}\), represented with \(L=2^{3d-1}\) roots on each side. If \(|X|\ge p^{1-\eta}\) with \(\eta<(3-b)/(3d\,2^{3d-1})\), this bound is power-large, since \(3d\ge6\). The scores belong to a single translate of \(Y\) or \(-Y\), so (4) is contradicted. This proves (1).

## 3. Scope, relative band and regression

In particular the first class includes \(\lambda=2,\ \mathcal P(T)=aT^2+bT+c,\ a\ne0\) for **every** coefficient choice modulo \(p\). There is no small nonresidue restriction. Finite degree, one polynomial residue digit, an actual index permutation, and the exact shifted lift (5) are genuine hypotheses. We did not obtain any such polynomial from Sidonicity or arbitrary near-six stock.

Together with the [non-dominant high-band extraction](original-curved-chart-power-defect-supplier.md#4-a-general-true-score-host-extraction-independent-of-this-model), this proves that any scalar \(p^{1-o(1)}\)-amplitude set for this entire class has measure \(\le p^{-3+o(1)}\), even without dominating the original moment. Fixed complex weights of modulus at most one are also allowed for **scalar** high sets: their \(2j\)th moments are at most the corresponding unweighted moments by taking absolute values in the true integer equality count. Thus the same positive unweighted probability convolution supplies the host at high weighted amplitude. This does not claim the full rotated eighth moment estimate \(p^{5+o(1)}\) or a projected adaptive-lower bound on the entire rotated class at all amplitudes.

[Finite checks](../experiments/astra63_curved_chart_power_defects.py) cover a noncoprime exact product projection, rotated modular digits of several degrees, genuine first-two cancellation and the mixed-modulus signed score. The finite checks do not verify the asymptotic transfer.
