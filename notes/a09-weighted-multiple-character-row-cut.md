# A09 — weighted multiple-character audit and the modular-energy barrier

Status: **PROVED external-theorem reduction; previous unconditional saving claim corrected.**  
The final assigned-prime signed aggregation remains OPEN.

This note adapts the \(\nu=1\) mechanism in Shkredov--Shparlinski,
*On Some Multiple Character Sums* (arXiv:1610.01061), to the physical
quadratic potential
\[
\phi(u)=3au^2+2bu.
\]

A previous version of this note incorrectly inserted the repository's
**exact-integer** divisor-Sidon energy of \(\phi(A)\) into a
\(\mathbf F_p\)-character argument.  That transfer is not automatic:
\(\phi(u)\) has height \(O(M^2)\) while the genuine first prime is
\(p\asymp M\), so distinct exact labels can alias modulo \(p\).
The corrected result below keeps the external theorem and identifies the
precise modular energy input still missing.

## 1. External \(\nu=1\) mechanism in support-sensitive form

Let \(\chi\) be a nonprincipal multiplicative character modulo \(p\),
extended by zero at \(0\). Suppose
\[
S
=
\sum_{a\in\mathcal A}\sum_{\omega\in\Omega}
\alpha_a\beta_\omega\,
\chi(a+\Lambda(\omega)),
\qquad
|\alpha_a|,|\beta_\omega|\le1.
\]
Put
\[
K(\lambda)
=
\sum_{\substack{\omega\in\Omega\\\Lambda(\omega)=\lambda}}
|\beta_\omega|.
\]
The first Cauchy step in the proof of Shkredov--Shparlinski Theorem 1.1
gives
\[
|S|^2
\le
\left(\sum_{\lambda\in\mathbf F_p}K(\lambda)^2\right)
\left(
\sum_{\lambda\in\mathbf F_p}
\left|\sum_{a\in\mathcal A}\alpha_a\chi(a+\lambda)\right|^2
\right).
\tag{1}
\]
Character orthogonality gives
\[
\sum_\lambda
\left|\sum_a\alpha_a\chi(a+\lambda)\right|^2
\le
p\sum_a|\alpha_a|^2.
\tag{2}
\]
Hence
\[
\boxed{
|S|
\le
p^{1/2}
\left(\sum_a|\alpha_a|^2\right)^{1/2}
\left(\sum_\lambda K(\lambda)^2\right)^{1/2}.
}
\tag{3}
\]

No factorization of the coupled \(\omega\)-weight is required.

## 2. Exact physical \(a+b+cd\) kernel

For four actual roots \(w_0,w_1,x_0,x_1\),
\[
\Delta A
=
\phi(x_1)+\phi(w_1)-\phi(x_0)-\phi(w_0).
\]
The quadratic difference factors:
\[
\phi(x_1)-\phi(x_0)
=
(x_1-x_0)\bigl(3a(x_1+x_0)+2b\bigr).
\tag{4}
\]
Thus
\[
\boxed{
\Delta A
=
\phi(w_1)-\phi(w_0)
+
(x_1-x_0)\bigl(3a(x_1+x_0)+2b\bigr),
}
\tag{5}
\]
which is exactly the \(a+b+cd\) form in the external theorem.

After singling out \(w_1\), the three-root composite label is
\[
\lambda
=
-\phi(w_0)+\phi(x_1)-\phi(x_0)
\pmod p.
\tag{6}
\]

## 3. Correct modular energy quantity

Let
\[
S_p=\phi(A'_p)\subset\mathbf F_p
\]
on the cleaned first-prime root core. Since \(\phi\) is quadratic and
\(p\nmid6a\), the map \(u\mapsto\phi(u)\) has fibre at most two modulo \(p\).

For the unweighted three-root label
\[
r_{3,p}(\lambda)
=
\#\{(w_0,x_1,x_0)\in (A'_p)^3:
-\phi(w_0)+\phi(x_1)-\phi(x_0)\equiv\lambda\pmod p\},
\]
Fourier orthogonality gives
\[
\sum_\lambda r_{3,p}(\lambda)^2
=
T_3^+(S_p),
\tag{7}
\]
the sixth additive moment of the **modular** potential set.

The general inequality
\[
T_3^+(S_p)
\le
|S_p|^2 E^+(S_p)
\tag{8}
\]
therefore yields, for arbitrary joint three-root weights,
\[
\sum_\lambda K(\lambda)^2
\le
T_3^+(S_p)
\le
n^{2+o(1)}E^+(S_p).
\tag{9}
\]

Combining (3) and (9),
\[
\boxed{
|S|
\ll
p^{1/2}n^{3/2+o(1)}
E^+(S_p)^{1/2}.
}
\tag{10}
\]

## 4. Exact threshold for a power saving

At the genuine first-prime scale \(p=n^{2+o(1)}\),
\[
|S|
\ll
n^{5/2+o(1)}E^+(S_p)^{1/2}.
\tag{11}
\]

If one had
\[
E^+(S_p)\le n^{3-\varepsilon},
\tag{12}
\]
then
\[
\boxed{
|S|\ll n^{4-\varepsilon/2+o(1)},
}
\tag{13}
\]
a genuine power saving over the four-root trivial scale.

But the generic finite-field energy bound is only
\[
E^+(S_p)\le |S_p|^3\le n^{3+o(1)}.
\tag{14}
\]
At exactly this scale, (11) is merely \(n^{4+o(1)}\): no saving.

Thus the external theorem by itself does **not** cross the Paley barrier.

## 5. Why the repository's exact divisor-Sidon theorem does not supply (12)

The repository proves an exact-integer bound
\[
E^+_{\mathbf Z}(\phi(A))\ll M^\eta n^2.
\tag{15}
\]
However modular equality permits
\[
\phi(x_1)+\phi(x_2)-\phi(x_3)-\phi(x_4)=kp
\]
for many nonzero integers \(k\). Because \(\phi(A)\) has height \(O(M^2)\)
and \(p\asymp M\), there can be \(O(M)\) possible carries.

Therefore (15) cannot be substituted into (9) without an additional
large-prime carry theorem.

This is exactly the same modular aliasing phenomenon already visible in
A01's many-switch obstruction.

## 6. The exact-score coordinate is the natural repair

A01 has the much stronger modular code
\[
U=(x,w)
\longmapsto
\bigl(T(U),\Phi(U)\bigr)
=
\bigl(P(x)+P(w),\phi(x)+\phi(w)\bigr)
\pmod p
\]
with fibre at most \(6\).

It also proves, for every fixed exact switching frequency \(\tau\), the
character operator bound
\[
\|K_{\tau,\chi}\|_{\rm op}\le6\sqrt p.
\]

Therefore the correct successor is not to seek an unconditional estimate for
\(E^+(S_p)\) alone. The modular potential coordinate must remain coupled to
the exact pair-score coordinate \(T\), whose positive switching distribution
already has the fourth-moment gain
\[
\sum_\tau \rho_{p,t}(\tau)^2
\ll
M^\eta n^{-2}W_p(t)^3.
\]

The missing theorem is a **joint \((T,\Phi)\) multiple-character estimate**
that prevents the modular aliases in (14) from aligning coherently across
many exact switching frequencies.

## 7. Hilbert-valued \(\nu=1\) identity remains valid

For any Hilbert space \(H\),
\[
\mathcal S
=
\sum_{s,\lambda}
\langle A_s,B_\lambda\rangle_H\,\chi(s+\lambda)
\]
satisfies
\[
\boxed{
|\mathcal S|
\le
\sqrt p
\left(\sum_s\|A_s\|_H^2\right)^{1/2}
\left(\sum_\lambda\|B_\lambda\|_H^2\right)^{1/2}.
}
\tag{16}
\]
This is just the \(\sqrt p\) operator norm of multiplicative-character
convolution tensored with the identity on \(H\).

The identity is useful only if the Hilbert coordinate retains the exact-score
information rather than making different score rows completely orthogonal and
thereby discarding the cross-row cancellation one needs.

## 8. Correct impact

The external theorem has narrowed the problem to one precise interface:

> prove a power saving for the modular potential energy **after coupling it
> to the exact pair-score/switching coordinate**.

Equivalently, a surviving many-\(\tau\) character correlation must exploit
mod-\(p\) potential aliases that are invisible to the exact-integer
divisor-Sidon theorem.

The next A09 target is therefore a joint score--potential energy / character
theorem, not a standalone sum-product or standalone Kloosterman theorem.

No unconditional \(n^{-1/2}\) saving is claimed in this corrected version.
