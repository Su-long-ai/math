# A01 — signed heavy mass transfers to phase-aligned rich fans

Status: **PROVED signed transfer theorem on the fixed-ratio branch.**  This closes the gap between positive heavy-mass extraction and retention of the actual complex Fourier coefficients.  The final contradiction on a phase-aligned fan remains OPEN.

Let
\[
E_\lambda=\{\alpha:\lambda n\le |F(\alpha)|<2\lambda n\}
\]
be a dyadic band satisfying
\[
\int_{E_\lambda}|F(\alpha)|^8\,d\alpha\ge n^{5+\delta}.
\]
Use the genuine first-prime conditional construction after the standard root-core and generic-secant deletions.

For every usable first prime \(p\), let
\[
Q_p(\alpha)
\]
be the first conditioned nonzero walk.  It is real-valued, and on the common set \(E'\subset E_\lambda\),
\[
Q_p(\alpha)\ge c_1\lambda^4
\tag{1}
\]
for an absolute fixed \(c_1>0\).

Split
\[
Q_p=H_p+L_p
\tag{2}
\]
according to exact scalar level:
\(H_p\) contains the outputs whose full level multiplicity satisfies
\[
c_t>L,\qquad
L=\lambda^4n^{1+\delta/2},
\tag{3}
\]
and \(L_p\) contains the complementary light levels.

Because \(c_t=c_{-t}\) and the conditional output pairs occur with their reversed conjugates, both pieces in (2) are real-valued.

## 1. If the signed heavy part is not positive, the light part is large

Fix
\[
0<c_2<c_1/4.
\]
Call \(p\) signed-heavy at \(\alpha\) if
\[
H_p(\alpha)\ge c_2\lambda^4.
\tag{4}
\]

Suppose \(p\) is not signed-heavy.  Then by (1),
\[
L_p(\alpha)
=
Q_p(\alpha)-H_p(\alpha)
\ge
(c_1-c_2)\lambda^4
=:c_3\lambda^4.
\tag{5}
\]

This is a one-sided statement: a large negative heavy contribution only makes the light part larger.

Every exact scalar frequency of \(L_p\) has positive base mass at most
\[
\Delta_p\le L/n^2.
\tag{6}
\]
Indeed each actual output atom is at most \(n^{-2}\), and a light exact level contains at most \(L\) full records.

## 2. Many light-signed primes force a second-prime contradiction

Choose second primes \(q\) in a fixed-ratio interval at
\[
Q
=
c_4\frac{\lambda^8n^2}{L},
\tag{7}
\]
where \(c_4>0\) is sufficiently small compared with \(c_3^2\).
For every \(p\), form the second nonzero conditional walk
\[
W_{p,q}=\mathcal C_qL_p.
\]
The basic conditional inequality gives
\[
W_{p,q}(\alpha)
\ge
|L_p(\alpha)|^2-q\Delta_p.
\tag{8}
\]
By (6)--(7),
\[
q\Delta_p\le 2c_4\lambda^8.
\tag{9}
\]

Hence on a prime satisfying (5),
\[
W_{p,q}(\alpha)
\ge
(c_3^2-2c_4)\lambda^8
\ge c_5\lambda^8.
\tag{10}
\]
For every other \(p\),
\[
W_{p,q}(\alpha)\ge-2c_4\lambda^8.
\tag{11}
\]

Let \(\mathcal S\subset E'\) be the set of \(\alpha\) for which fewer than half of the usable first primes are signed-heavy.  Then at least half satisfy (10).  Taking \(c_4\) smaller if necessary, (10)--(11) imply
\[
\frac1{N_{\mathcal P}N_{\mathcal Q}}
\sum_{p,q}W_{p,q}(\alpha)
\ge c_6\lambda^8
\qquad(\alpha\in\mathcal S).
\tag{12}
\]

Each \(W_{p,q}\) has total positive base mass at most one, hence
\[
\|W_{p,q}\|_2^2\le1.
\]
Its nonzero frequencies are divisible by \(pq\).  A nonzero physical frequency has height \(M^{O_P(1)}\), while both prime ranges are polynomially large, so it belongs to only \(O_{P,\delta}(1)\) ordered \((p,q)\) supports.

Parseval and Cauchy therefore give
\[
\left\|
\frac1{N_{\mathcal P}N_{\mathcal Q}}
\sum_{p,q}W_{p,q}
\right\|_2^2
\ll
\frac1{N_{\mathcal P}N_{\mathcal Q}}.
\tag{13}
\]
Combining (12)--(13),
\[
|\mathcal S|
\ll
\frac{\lambda^{-16}}
{N_{\mathcal P}N_{\mathcal Q}}.
\tag{14}
\]

Using
\[
N_{\mathcal P}
\gg
\frac{\lambda^4n^2}{D\log n},
\qquad
N_{\mathcal Q}
\gg
\frac{\lambda^8n^2}{L\log n},
\]
one obtains
\[
\boxed{
|\mathcal S|
\ll
\frac{
D\,L\,\lambda^{-28}(\log n)^2
}{n^4}.
}
\tag{15}
\]

With (3),
\[
\boxed{
|\mathcal S|
\ll
D\,\lambda^{-24}(\log n)^2
n^{-3+\delta/2}.
}
\tag{16}
\]

On the other hand the band lower bound and \(|F|<2\lambda n\) imply
\[
|E'|
\gg
\lambda^{-8}n^{-3+\delta}.
\tag{17}
\]
Therefore
\[
\frac{|\mathcal S|}{|E'|}
\ll
D(\log n)^2\lambda^{-16}n^{-\delta/2}.
\tag{18}
\]

In particular, on every fixed-ratio band,
\[
\boxed{
|\mathcal S|=o(|E'|).
}
\tag{19}
\]
More generally the same conclusion holds for \(\lambda=n^{-\theta}\) with
\[
16\theta<\delta/2
\]
and the usual polynomial second-prime range margins.

Thus for almost every \(\alpha\in E'\), at least a positive proportion of all usable genuine first primes satisfy
\[
\boxed{
H_p(\alpha)\ge c_2\lambda^4.
}
\tag{20}
\]

## 3. A common real phase selects positive heavy mass

Fix
\[
\alpha\in E'\setminus\mathcal S
\]
and one signed-heavy prime \(p\).

Write the heavy polynomial in its actual records:
\[
H_p(\alpha)
=
\sum_{e\in\mathcal H_p}
\lambda_{p,e}\,\zeta_e(\alpha),
\qquad
|\zeta_e(\alpha)|\le1.
\tag{21}
\]
Here
\[
\zeta_{(U,V)}(\alpha)
=
B_U(\alpha)\overline{B_V(\alpha)}
\]
is the genuine complex root coefficient, including the exact Fourier phase.

Since \(H_p(\alpha)\) is real and satisfies (20), define
\[
\eta_\lambda=\frac{c_2\lambda^4}{2}
\]
and retain only
\[
\mathcal H^+_{p,\alpha}
=
\{e\in\mathcal H_p:
\Re\zeta_e(\alpha)\ge\eta_\lambda\}.
\tag{22}
\]

Let
\[
d^+_{p,\alpha}
=
\sum_{e\in\mathcal H^+_{p,\alpha}}
\lambda_{p,e}.
\]
The total positive base mass of the first conditional walk is at most one.  Therefore
\[
H_p(\alpha)
\le
d^+_{p,\alpha}
+\eta_\lambda(1-d^+_{p,\alpha})
\le
d^+_{p,\alpha}+\eta_\lambda.
\]
Using (20),
\[
\boxed{
d^+_{p,\alpha}\ge\eta_\lambda.
}
\tag{23}
\]

So the signed lower bound produces a genuine positive subfamily whose **individual complex edges all point into the same fixed half-plane**.  There is no prime-dependent phase rotation.

At fixed ratio, \(\eta_\lambda\asymp1\).

## 4. Aggregate the phase-aligned edges over the real first primes

For fixed \(\alpha\in E'\setminus\mathcal S\), define
\[
w_\alpha(e)
=
\sum_{\substack{p\ {\rm signed\text{-}heavy}\\
e\in\mathcal H^+_{p,\alpha}}}
\lambda_{p,e}.
\tag{24}
\]

A nonzero exact scalar level has only \(O_P(1)\) first-range prime divisors, and every atom is at most \(n^{-2}\).  Hence
\[
\boxed{
w_\alpha(e)\le n^{-2+o(1)}.
}
\tag{25}
\]

By (23) and the positive proportion of signed-heavy primes,
\[
\sum_e w_\alpha(e)
\gg
\eta_\lambda N_{\mathcal P}.
\tag{26}
\]
On a fixed-ratio band,
\[
\boxed{
\sum_e w_\alpha(e)
=
n^{2-o(1)}.
}
\tag{27}
\]

Rescale
\[
a_\alpha(e)=n^2w_\alpha(e).
\tag{28}
\]
Then
\[
\boxed{
a_\alpha(e)\le n^{o(1)},
\qquad
\sum_ea_\alpha(e)=n^{4-o(1)}.
}
\tag{29}
\]

Every prime-labelled contribution inside \(a_\alpha(e)\) satisfies
\[
\boxed{
\Re\!\left(
B_U(\alpha)\overline{B_V(\alpha)}
\right)
\ge\eta_\lambda.
}
\tag{30}
\]

## 5. Weighted rich-fan extraction now retains the complex phase

Apply the weighted triple-codegree identity to \(a_\alpha\):
\[
c_\alpha(U_0,U_1,U_2)
=
\sum_V
a_\alpha(U_0,V)
a_\alpha(U_1,V)
a_\alpha(U_2,V).
\]
Exactly as in the positive weighted rich-fan theorem,
\[
\sum_{U_0,U_1,U_2}c_\alpha
\ge
n^{8-o(1)}.
\]
Since each fan has weight at most \(n^{2+o(1)}\), there are
\[
\boxed{
n^{6-o(1)}
}
\tag{31}
\]
ordered outer triples with
\[
\boxed{
c_\alpha(U_0,U_1,U_2)=n^{2-o(1)}.
}
\tag{32}
\]

Expanding one such fan back into its real prime labels, the repeated-prime contribution is still only \(n^{1+o(1)}\).  Therefore almost all of (32) consists of common inner pairs \(V\) carrying three pairwise distinct genuine first primes
\[
(p_0,p_1,p_2)
\]
and satisfying simultaneously
\[
\boxed{
\Re\!\left(
B_{U_i}(\alpha)\overline{B_V(\alpha)}
\right)
\ge\eta_\lambda,
\qquad i=0,1,2.
}
\tag{33}
\]

The previously proved prime-triple and two-resultant fibre theorems remain valid on this restricted family.  Hence every phase-aligned rich fan still occupies
\[
n^{2-o(1)}
\]
ordered prime triples and
\[
n^{2-o(1)}
\]
exact two-resultant pairs.

## 6. What has been closed

The earlier weighted rich-fan theorem retained only the positive conditional masses.

Equations (20)--(33) close that gap:

> on almost every point of a fixed-ratio counterexample band, a power-scale family of genuine first-prime heavy records can be transferred to rich shared-root fans **without discarding the actual complex Fourier phase**.

The transferred edges are not merely arbitrary complex coefficients: after one common choice of the real axis, every retained edge has a uniformly positive real part.

## 7. Exact remaining obstruction

Phase alignment itself is not yet a contradiction.  On the original large Fourier band, pair-vertex phases can genuinely be coherent.

The live object is now much narrower:

- one fixed \(\alpha\);
- \(n^{6-o(1)}\) rich outer triples;
- \(n^{2-o(1)}\) phase-aligned common inner mass per fan;
- three pairwise distinct real first primes on almost all fan mass;
- near-injective prime-triple and two-resultant codes.

The next theorem must show that this simultaneous phase coherence cannot coexist with the near-bijective cross-prime/resultant codes, or else classify the resulting phase geometry as an already-paid carrier.

No further positive-mass transfer is missing.
