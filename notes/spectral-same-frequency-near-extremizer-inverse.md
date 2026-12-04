# Spectral branch — same-frequency criticality forces a common near-extremizer set

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED quantitative stability / inverse theorem. The unrestricted scalar eighth remains OPEN.**

The current two-port spectral frontier has already separated and paid the joint
trivial frequency.  On the remaining common nontrivial spectrum, the one-port
joint \(S_4\) theorem gives a fixed-power average saving, but the exact
two-port quantity uses the **same** \((\xi,\chi)\) on both ports.  Multiplying
the two one-port averages is false in general.

This note records the sharp positive information contained in any failure to
gain beyond that critical line:

> if the same-frequency product is a fixed proportion of the one-port
> critical upper, then the two ports share a polynomial-size set of
> **the same nontrivial physical frequencies** on which both normalized
> fourth moments are large.  If the product nearly saturates the critical
> upper, both normalized fourth moments are almost Boolean and are close in
> \(L^2\).

Thus the surviving obstruction is not diffuse frequency correlation.  It is
a synchronized near-extremizer set for the two genuine physical ports.

No new character, Fourier coordinate, projector, row copy, or sampling
normalization is introduced.

---

## 1. Exact normalization

Let
\[
\Omega=\{(\xi,\chi):(\xi,\chi)\neq(0,\mathbf 1)\}
\]
be the common nontrivial native spectrum, and retain the original full
normalization
\[
P=p(p-1).
\]

For each \(\omega=(\xi,\chi)\in\Omega\), put
\[
X_\omega=\|X_{\xi,\chi}\|_{S_4}^4,
\qquad
Y_\omega=\|Y_{\xi,\chi}\|_{S_4}^4.
\]

The phase-blind one-port majorant from the existing center-state
factorization is
\[
U=B_t^2J_t^2,
\]
up to the harmless \(M^{o(1)}\) factor already present throughout the
checkpoint ledger.  Thus
\[
0\le X_\omega,Y_\omega\le M^{o(1)}U.
\]

Absorb one common subpower factor into \(U\) and define
\[
x_\omega=\frac{X_\omega}{U},
\qquad
y_\omega=\frac{Y_\omega}{U},
\qquad
0\le x_\omega,y_\omega\le1.
\tag{1}
\]

For a function on \(\Omega\), use the subprobability average
\[
\langle f\rangle
=
\frac1P\sum_{\omega\in\Omega}f(\omega).
\tag{2}
\]

The proved one-port spectral theorem gives
\[
\boxed{
\langle x\rangle,\ \langle y\rangle
\le
\mu,
\qquad
\mu=M^{o(1)}\frac{A_t}{B_t}.
}
\tag{3}
\]

On a historical hard level,
\[
\mu\ll M^{o(1)}\frac n{A_t}
\le n^{-\delta+o(1)}.
\tag{4}
\]

Define the normalized same-frequency product
\[
\boxed{
\Gamma=\langle xy\rangle.
}
\tag{5}
\]

Since \(0\le x,y\le1\),
\[
\boxed{
\Gamma\le
\min(\langle x\rangle,\langle y\rangle)
\le\mu.
}
\tag{6}
\]

Equation (6) is the exact one-port critical line.

---

## 2. Threshold inverse theorem

Fix \(0<s<1\) and let
\[
\Omega_s
=
\{\omega\in\Omega:x_\omega\ge s,\ y_\omega\ge s\},
\]
with normalized density
\[
d_s=\frac{|\Omega_s|}{P}.
\tag{7}
\]

Pointwise,
\[
xy
\le
sx+sy+\mathbf1_{\{x\ge s,\ y\ge s\}}.
\tag{8}
\]

Indeed, if \(x<s\) then \(xy\le sy\); if \(y<s\) then
\(xy\le sx\); if both are at least \(s\), the indicator already dominates
\(xy\le1\).

Averaging (8) and using (3),
\[
\boxed{
d_s\ge \Gamma-2s\mu.
}
\tag{9}
\]

Conversely, Markov gives
\[
d_s
\le
\min\!\left(
\frac{\langle x\rangle}{s},
\frac{\langle y\rangle}{s}
\right)
\le
\boxed{\frac{\mu}{s}}.
\tag{10}
\]

Choose
\[
s=\frac{\Gamma}{4\mu}
\qquad(\Gamma>0).
\tag{11}
\]
Since \(\Gamma\le\mu\), this is a legal threshold \(s\le1/4\).  Then
\[
\boxed{
d_s\ge\frac{\Gamma}{2},
}
\tag{12}
\]
while
\[
\boxed{
d_s\le\frac{4\mu^2}{\Gamma}.
}
\tag{13}
\]

Therefore any same-frequency product of size
\[
\Gamma\ge c\mu
\tag{14}
\]
for fixed \(c>0\) forces a common nontrivial frequency set of density
\[
\boxed{
d_{c/4}\asymp_c \mu
}
\tag{15}
\]
on which **both** ports carry a fixed fraction of their phase-blind
fourth-moment ceiling.

At a hard level this common set has relative density
\[
n^{-\delta+o(1)}
\]
at the one-port critical scale.  It is small but polynomial, and the same
physical \((\xi,\chi)\) is used on both ports.

---

## 3. Near-saturation forces almost-Boolean spectra

Assume the stronger near-critical hypothesis
\[
\boxed{
\Gamma\ge(1-\varepsilon)\mu,
\qquad 0<\varepsilon<1.
}
\tag{16}
\]

Because \(\Gamma\le\langle x\rangle,\langle y\rangle\le\mu\),
\[
(1-\varepsilon)\mu
\le
\langle x\rangle,\langle y\rangle
\le
\mu.
\tag{17}
\]

Cauchy gives
\[
\Gamma^2
\le
\langle x^2\rangle\langle y^2\rangle.
\tag{18}
\]
Since \(x^2\le x\) and \(y^2\le y\),
\[
\langle x^2\rangle,\langle y^2\rangle\le\mu.
\]
Hence each factor in (18) is bounded below by
\[
\boxed{
\langle x^2\rangle,\langle y^2\rangle
\ge
\frac{\Gamma^2}{\mu}
\ge
(1-\varepsilon)^2\mu.
}
\tag{19}
\]

Therefore
\[
\boxed{
\langle x(1-x)\rangle
=
\langle x\rangle-\langle x^2\rangle
\le
(2\varepsilon-\varepsilon^2)\mu,
}
\tag{20}
\]
and identically
\[
\boxed{
\langle y(1-y)\rangle
\le
(2\varepsilon-\varepsilon^2)\mu.
}
\tag{21}
\]

So each normalized port spectrum is close to a \(0/1\)-valued profile in
the exact weighted sense relevant to its critical mean.

Moreover,
\[
\begin{aligned}
\langle (x-y)^2\rangle
&=
\langle x^2\rangle+\langle y^2\rangle-2\langle xy\rangle\\
&\le
\langle x\rangle+\langle y\rangle-2\Gamma\\
&\le
2\varepsilon\mu.
\end{aligned}
\]
Thus
\[
\boxed{
\langle (x-y)^2\rangle\le2\varepsilon\mu.
}
\tag{22}
\]

Equations (20)--(22) are a genuine stability statement:

> near saturation forces the two ports to have essentially the same
> near-indicator bad-frequency profile.

This is strictly stronger than saying that their bad-frequency sets merely
intersect.

---

## 4. Exact phase-alignment lemma at a positive trace ceiling

The preceding theorem is spectral and uses only the already-proved one-port
bounds.  To convert a near-extremal frequency into physical geometry, use
the following elementary but exact lemma.

Suppose one physical fourth-trace contribution has an expansion
\[
F_\omega
=
\sum_{\mathfrak r} c_{\mathfrak r}
z_{\mathfrak r}(\omega),
\qquad
c_{\mathfrak r}\ge0,
\qquad
|z_{\mathfrak r}(\omega)|=1,
\tag{23}
\]
and let its exact positive majorant be
\[
M_+=\sum_{\mathfrak r}c_{\mathfrak r}.
\tag{24}
\]

If
\[
\operatorname{Re}F_\omega
\ge
(1-\eta)M_+,
\tag{25}
\]
then
\[
\begin{aligned}
\sum_{\mathfrak r}
c_{\mathfrak r}|1-z_{\mathfrak r}(\omega)|^2
&=
2\sum_{\mathfrak r}
c_{\mathfrak r}
(1-\operatorname{Re}z_{\mathfrak r}(\omega))\\
&=
2(M_+-\operatorname{Re}F_\omega)\\
&\le
\boxed{2\eta M_+.}
\end{aligned}
\tag{26}
\]

Thus near saturation of the **exact** positive trace majorant forces almost
all of the original weighted physical rectangles to have nearly aligned
joint phase at that same \(\omega=(\xi,\chi)\).

No counting measure replaces the original coefficients
\(c_{\mathfrak r}\).

---

## 5. Why the crude \(U=B_t^2J_t^2\) ceiling must not be confused with the exact trace majorant

The quantity \(U\) is a uniform phase-blind estimate.  It need not equal the
exact positive rectangle mass \(M_+\) for one port.

Therefore (26) may not be inferred merely from
\[
X_\omega\approx U.
\]

The correct dichotomy is:

1. **positive-majorant slack:** if the exact positive port trace is a fixed
   power below \(U\) on the frequencies carrying the product, then the
   two-port same-frequency quantity already gains that power;

2. **near-exact saturation:** otherwise the common set supplied by
   (9)--(15) contains frequencies on which the exact positive trace is also
   near its ceiling, and (26) yields genuine physical phase alignment on the
   original rectangles.

This separates analytic slack from structural coherence instead of hiding
both inside the same Schur bound.

---

## 6. Relation to the current physical checkpoints

The conclusion is compatible with, but stronger in a different direction
than, the existing results.

- The trivial joint frequency has already been paid.  Every frequency in
  \(\Omega_s\) is genuinely nontrivial.
- The one-port \(S_4\) theorem supplies (3) with the original reciprocal-row
  weights.
- Fixed relative-label/codegree theorems alone cannot improve (6); the
  critical-line audit already proves that.
- The fixed-character / fixed-shift angular-row theorem shows how a genuine
  nonprincipal character can support a coherent physical row-pair book once
  the corresponding centered synthesis is present.
- The present theorem says that failure of same-frequency strictness forces
  **both ports simultaneously** into a common near-extremal native spectrum.

One must not identify the additive frequency \(\xi\) here with a different
score-shift or row-difference Fourier coordinate.  Any such transfer still
requires an existing physical intertwiner.

---

## 7. Exact successor

The same-frequency obstruction has now been reduced to the following
stability problem.

On a common set
\[
\Omega_{\rm bad}\subseteq\Omega,
\qquad
\frac{|\Omega_{\rm bad}|}{P}
\asymp
M^{o(1)}\frac{A_t}{B_t},
\tag{27}
\]
both physical ports are simultaneously near-extremal.

A closing theorem may now take either form:

1. **strict spectral stability:** prove that a nontrivial native
   \((\xi,\chi)\) cannot make both synchronized ports near-extremal unless
   the common book lies on a bounded-degree exact carrier already paid by
   the cross-prime/incidence machinery;

2. **physical inverse:** use (26) to show that simultaneous phase alignment
   on both ports forces a repeated exact voltage/B09 relation, then invoke
   the existing bounded full-correspondence fibres / rainbow carrier;

3. **countermodel:** construct a fully physical, curve-poor synchronized
   two-port book with a common nontrivial near-extremizer set of density
   (27).  Such a model would sharply terminate this spectral route and
   redirect the proof to integer-carry geometry.

The key point is that the remaining task is no longer an arbitrary
same-frequency correlation estimate.  It is a **common nontrivial
near-extremizer classification** with all original weights and projection
order intact.

The unrestricted scalar eighth remains OPEN.
