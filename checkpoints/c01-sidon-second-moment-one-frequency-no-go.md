# C01 audit — the Hilbert-valued Sidon theorem is sharp against a one-frequency extremizer at the second moment

**Status: PROVED abstract NO-GO.**

C07 checkpoint 12 proves the first spectral moment of the genuine
same-frequency two-port Sidon transform.  The remaining edge-uniform target
is a second frequency moment.

That second moment cannot follow from the vector-valued Sidon theorem
alone, even with perfect finite fibres and no row-placement loss.

There is an exact one-frequency extremizer already in the scalar
one-dimensional Hilbert case.

Let the live ratio chart be
\[
\mathcal C
=
\mathbf F_p\setminus\{0,-1\},
\]
and
\[
\Lambda(c)=\frac{2c+1}{c(c+1)}.
\]
Fix one target frequency
\[
(\xi_0,\chi_0)
\in
\mathbf F_p\times\widehat{\mathbf F_p^\times}.
\]
For fixed nonzero physical row-difference scalars \(u,v\) and traversal
signs \(\varepsilon_1,\varepsilon_2\), choose normalized port coefficients
\[
\boxed{
f(c)
=
|\mathcal C|^{-1/2}
e_p(-\xi_0uc)\,
\overline{\chi_0(\Lambda(c)^{\varepsilon_1})},
}
\tag{1}
\]
\[
\boxed{
g(d)
=
|\mathcal C|^{-1/2}
e_p(-\xi_0vd)\,
\overline{\chi_0(\Lambda(d)^{\varepsilon_2})}.
}
\tag{2}
\]

Then
\[
\|f\|_2=\|g\|_2=1.
\tag{3}
\]

For the C02 same-frequency transform
\[
\mathcal B_{\xi,\chi}
=
\sum_{c,d}
f(c)g(d)
e_p(\xi(uc+vd))
\chi\!\left(
\Lambda(c)^{\varepsilon_1}
\Lambda(d)^{\varepsilon_2}
\right),
\tag{4}
\]
one has at the chosen frequency
\[
\boxed{
\mathcal B_{\xi_0,\chi_0}
=
|\mathcal C|
=
p+O(1).
}
\tag{5}
\]

With the single genuine voltage-projector normalization
\[
\widetilde{\mathcal B}_{\xi,\chi}
=
p^{-1}\mathcal B_{\xi,\chi},
\tag{6}
\]
the selected frequency therefore has
\[
\boxed{
|\widetilde{\mathcal B}_{\xi_0,\chi_0}|
=
1+O(p^{-1}).
}
\tag{7}
\]

There are
\[
p(p-1)=p^{2+o(1)}
\]
frequency pairs.  Consequently
\[
\boxed{
\mathbb E_{\xi,\chi}
|\widetilde{\mathcal B}_{\xi,\chi}|^4
\ge
p^{-2+o(1)}.
}
\tag{8}
\]

On the other hand the C02/C07 weighted Sidon theorem gives
\[
\boxed{
\mathbb E_{\xi,\chi}
|\widetilde{\mathcal B}_{\xi,\chi}|^2
\ll
p^{-2}.
}
\tag{9}
\]

Thus the extremizer has the sharp concentration pattern
\[
\boxed{
\mathbb E|\widetilde{\mathcal B}|^4
\asymp
\mathbb E|\widetilde{\mathcal B}|^2,
}
\tag{10}
\]
rather than
\[
(\mathbb E|\widetilde{\mathcal B}|^2)^2.
\]

Equivalently, the fourth moment is larger than the square of the second
moment by
\[
\boxed{p^{2+o(1)}.}
\tag{11}
\]

This is an abstract coefficient example inside exactly the weighted Sidon
framework.  Therefore no argument using only

- finite fibres of
  \[
  \Phi(c,d)
  =
  (uc+vd,\Lambda(c)^{\varepsilon_1}\Lambda(d)^{\varepsilon_2});
  \]
- Hilbert-valued Cauchy;
- row-triple placement;
- or the first \(L^2_{\xi,\chi}\) bound

can prove the required second-frequency-moment estimate.

The missing input must constrain the **physical origin of the coefficient
vectors**.

---

## 1. The extremizer is exactly character alignment

For (1)--(2),
\[
f(c)g(d)
\]
is the complex conjugate of the phase appearing in (4) at
\((\xi_0,\chi_0)\).

Hence every \((c,d)\) term has the same phase at that frequency.
The large spike is not caused by a large fibre of \(\Phi\); every fixed
\((S,P)\)-fibre may still have absolute bounded size.

So another fibre theorem cannot remove this example.

---

## 2. First moment remains perfectly controlled

The C02 weighted Sidon identity says
\[
\mathbb E_{\xi,\chi}
|\mathcal B_{\xi,\chi}|^2
=
\sum_{S,P}
\left|
\sum_{\Phi(c,d)=(S,P)}
f(c)g(d)
\right|^2
\le5.
\tag{12}
\]

After the physical \(p^{-1}\) amplitude,
\[
\boxed{
\mathbb E
|\widetilde{\mathcal B}|^2
\le5p^{-2}.
}
\tag{13}
\]

The single spike (7) contributes
\[
p^{-2+o(1)}
\]
to this mean square, so it is fully compatible with (13).

Thus checkpoint 12 is sharp at its stated moment.

---

## 3. Why this does not yet give a physical scalar counterexample

The coefficients (1)--(2) are arbitrary ratio-profile weights.

In the actual scalar problem, the port coefficients are not free:

- they are built from common physical center records;
- they contain original reciprocal row factors;
- ultimately they arise from one globally shared rank-one root coefficient
  system;
- adjacent port states must satisfy exact cubic provenance and cycle/return
  compatibility.

The abstract extremizer does **not** prove that one can realize
\[
f(c)\propto
e_p(-\xi_0uc)
\overline{\chi_0(\Lambda(c)^{\varepsilon_1})}
\]
simultaneously on a power-large physical two-port carrier.

It proves only that **some additional physical coherence theorem is
mathematically necessary.**

---

## 4. Exact physical successor

A second-frequency spike of the actual C07 transform means that, on a
large weighted family,
the physical coefficient phase approximately cancels
\[
e_p(\xi_0uc)
\chi_0(\Lambda(c)^{\varepsilon_1})
\tag{14}
\]
on the first port and the analogous phase on the second.

Because the same root coefficients participate in many ports/rows, such an
alignment must be compatible around physical cycles.

Therefore the correct successor is:

> **spectral-spike inverse.**  
> Show that a fixed-power concentration of the second frequency moment
> forces a power-large physical cycle/theta family on which the combined
> additive-voltage / quotient-character phase is a root coboundary.
> Then use the already-proved B04/Heisenberg non-coboundary return
> invariants to rule out the generic branch, or classify the remaining
> reflection/matching lanes.

This is stronger and more precise than another support or fibre theorem.

---

## 5. Mandatory negative control

Any spectral-spike inverse must permit a matching-scale family.

On a matching, arbitrary edge phases can be absorbed independently into
root coefficients without creating a cycle consistency condition.

Therefore the theorem may only rule out **superlinear / cycle-rich**
alignment, exactly as required by the A08 controls and C06 harmonic
dichotomy.

This matches the current architecture:

\[
\text{large second moment}
\Rightarrow
\text{phase alignment}
\Rightarrow
\text{cycle-rich physical reuse}
\Rightarrow
\text{non-coboundary return test}.
\]

No global STATUS.md or HANDOFF.md edit is made.
