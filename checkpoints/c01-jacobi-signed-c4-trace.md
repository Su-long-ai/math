# C01 checkpoint 16 — the equal-voltage Jacobi phase has a nondegenerate signed \(C_4\) trace

**Status: PROVED exact rectangle phase + complete-coordinate square-root cancellation. Scalar eighth remains OPEN.**

Checkpoint 15 gives the equal-voltage difference kernel
\[
R(d)=\frac{2d+1}{d(d+1)},
\qquad
k(d)=\chi(R(d)),
\tag{1}
\]
where \(\chi\) is a nontrivial multiplicative character.

The one-step complete convolution has \(O(\sqrt p)\) spectral norm, but an
arbitrary physical mask can destroy that cancellation.

The first mask-sensitive object is the fourth trace.  For a genuine
rectangle it carries the phase
\[
\boxed{
\mathscr H(a,b;c,d)
=
\chi\!\left(
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}
\right).
}
\tag{2}
\]

This checkpoint proves that, for distinct left potential coordinates
\(a\ne b\), the dependence on the fourth coordinate \(d\) is
algebraically nondegenerate:

\[
\boxed{
X\longmapsto \frac{R(X-b)}{R(X-a)}
\text{ is not an }m\text{-th power in }
\overline{\mathbf F}_p(X)
}
\tag{3}
\]
for any \(m>1\), unless \(a=b\).

Consequently the complete fourth-coordinate sum has square-root
cancellation:
\[
\boxed{
\left|
\sum_{d\in\mathbf F_p}
\mathscr H(a,b;c,d)
\right|
\ll\sqrt p
\qquad(a\ne b),
}
\tag{4}
\]
after deleting the bounded singular set.

Thus the signed \(C_4\) trace has no hidden algebraic identity component
coming from the Jacobi phase.  Any remaining high-\(Q\) obstruction must
come from the **incomplete physical rectangle support**.

---

## 1. Exact fourth-trace phase

Let \(L,R\) be two vertex sets with potential coordinates
\[
F_L:L\to\mathbf F_p,
\qquad
F_R:R\to\mathbf F_p.
\]
For a physical incidence mask \(A_{\ell r}\ge0\), define
\[
M_{\ell r}
=
A_{\ell r}\,
k(F_R(r)-F_L(\ell)).
\tag{5}
\]

Then
\[
\operatorname{tr}\bigl((MM^*)^2\bigr)
=
\sum_{\ell,\ell',r,r'}
M_{\ell r}
\overline{M_{\ell'r}}
M_{\ell'r'}
\overline{M_{\ell r'}}.
\tag{6}
\]

Write
\[
a=F_L(\ell),
\quad
b=F_L(\ell'),
\quad
c=F_R(r),
\quad
d=F_R(r').
\]
The phase of one rectangle is
\[
\begin{aligned}
&
k(c-a)\,
\overline{k(c-b)}\,
k(d-b)\,
\overline{k(d-a)}
\\
&\qquad=
\boxed{
\chi\!\left(
\frac{R(c-a)R(d-b)}
     {R(c-b)R(d-a)}
\right).
}
\end{aligned}
\tag{7}
\]

Thus C04's genuine rectangles are exactly the first place where the
Jacobi difference kernel produces a nontrivial phase holonomy after the
physical mask is retained.

---

## 2. Reduction to one shifted rational ratio

Fix
\[
a,b,c
\]
away from the singular values required by the physical chart.

The factor
\[
\frac{R(c-a)}{R(c-b)}
\]
is constant in \(d\).  Therefore the fourth-coordinate dependence in
(7) is
\[
\boxed{
S_{a,b}(X)
=
\frac{R(X-b)}{R(X-a)}.
}
\tag{8}
\]

Translation lets us put \(b=0\) and
\[
\delta=a-b=a.
\]
Then the divisor of
\[
R(X)=\frac{2X+1}{X(X+1)}
\]
has finite part
\[
[-1/2]-[0]-[-1]
\]
and a simple zero at infinity.

The infinity terms cancel in the ratio
\[
R(X)/R(X-\delta).
\]

---

## 3. The shifted ratio is never a multiplicative power for a clean rectangle

If
\[
\delta\notin\{0,\pm1/2,\pm1\},
\]
the six finite shifted zero/pole locations are distinct.  In particular
the divisor of \(S_{a,b}\) contains coefficients \(\pm1\), so it cannot
be an \(m\)-th power for any \(m>1\).

It remains to inspect the only possible overlap shifts.

### \(\delta=1/2\)

After combining coincident divisor points, one obtains coefficients
including
\[
-1,\quad +1
\]
at unmatched points (while two other points acquire coefficients
\(\pm2\)).  Hence the divisor is not divisible by any \(m>1\).

### \(\delta=-1/2\)

The same direct combination again leaves unmatched simple divisor points.

### \(\delta=1\)

The overlap cancels part of the divisor, but four finite points retain
simple coefficients \(\pm1\).

### \(\delta=-1\)

Likewise four finite points retain simple coefficients.

Thus the only shift for which every divisor coefficient vanishes is
\[
\delta=0,
\]
i.e.
\[
a=b,
\]
when \(S_{a,b}\equiv1\).

Therefore, for \(p>3\),
\[
\boxed{
a\ne b
\Longrightarrow
S_{a,b}(X)
\text{ is not an }m\text{-th power}
}
\tag{9}
\]
for every \(m>1\).

This includes quadratic/Legendre characters and every fixed nontrivial
character order.

---

## 4. Complete fourth-coordinate Weil bound

Let \(\chi\) have order \(m>1\).

For
\[
a\ne b,
\]
equation (9) puts the complete rational character sum
\[
\sum_X\chi(S_{a,b}(X))
\]
under the standard Weil bound.

The rational function has bounded conductor independent of \(p\), so
\[
\boxed{
\left|
\sum_{X\in\mathbf F_p}
\chi\!\left(
\frac{R(X-b)}{R(X-a)}
\right)
\right|
\le C\sqrt p
}
\tag{10}
\]
after assigning zero at the bounded singular set.

Multiplying by the constant phase
\[
\chi\!\left(\frac{R(c-a)}{R(c-b)}\right)
\]
gives (4).

Thus there is no exceptional clean pair \(a\ne b\) for which the
rectangle phase becomes an identically trivial character.

---

## 5. Diagonal potential collisions are the only algebraic identity branch

The only identity case in (9) is
\[
a=b.
\]

This is a **potential-coordinate collision**, not a new phase resonance.

Therefore a rectangle trace may be separated into:

1. \(F_L(\ell)=F_L(\ell')\), a collision fibre of the vertex-potential map;
2. \(F_L(\ell)\ne F_L(\ell')\), where the complete fourth-coordinate phase
   is Weil-nondegenerate.

The symmetric statement holds on the right side.

This identifies a precise new positive quantity:
\[
\boxed{
E_F
=
\sum_z
\left(
\sum_{\ell:F_L(\ell)=z} w_\ell
\right)^2,
}
\tag{11}
\]
or its row-normalized physical analogue.

A large \(F\)-collision energy is a real remaining obstruction; it should
not be hidden inside the signed phase estimate.

---

## 6. Interface with C04's weighted \(C_4\) split

C04's abstract weighted codegree theorem gives
\[
\sum_{v\ne v'}d(v,v')^2
\le
\Lambda\cdot(\text{low-codegree mass})
+
4Q,
\tag{12}
\]
where \(Q\) is genuine weighted rectangle mass.

Checkpoint 16 says that on the equal-voltage/Jacobi branch, the high-\(Q\)
term is not merely a positive rectangle count.  Before absolute values it
carries the explicit signed phase (7).

For complete fourth-coordinate support, every clean off-diagonal pair
gets the square-root gain (10).

Hence the live high-\(Q\) target can be sharpened to:

> prove a restriction estimate for the **actual physical fourth-coordinate
> set** in (7), or charge the failure to \(F\)-collision energy (11).

No new algebraic phase exception needs to be classified.

---

## 7. Exact limitation: broad support is not complete support

Equation (10) is a complete-field theorem.

If the physical fourth coordinates form an arbitrary subset
\[
D\subset\mathbf F_p,
\]
there is no uniform square-root bound for
\[
\sum_{d\in D}\chi(S_{a,b}(d)).
\]

A matching-like or adversarially selected subset can retain one sign of
the character.

Therefore neither

- many distinct \(d\)'s;
- broad C02 \(J\);
- broad B03 labels;

alone justifies replacing the physical subset by the whole field.

This is the precise point where an additive-combinatorial restriction
theorem or a second independent exact code is still required.

---

## 8. Successor

The strongest next target is now a **physical restriction estimate** for
the signed rectangle phase.

Candidate formulation: for a fixed clean left pair
\[
(\ell,\ell')
\]
and the actual row-normalized family of common right neighbors \(r'\),
show that
\[
\sum_{r'}
w(r')\,
\chi\!\left(
\frac{R(F(r')-F(\ell'))}
     {R(F(r')-F(\ell))}
\right)
\]
has a power saving unless the right-neighbor set has large collision
energy in one of the already tracked exact coordinates
\[
(J,\tau,\Delta\Sigma,\Delta\Tau)
\]
or in \(F\) itself.

That is a strictly narrower signed endpoint than the original scalar
eighth.

No global STATUS.md or HANDOFF.md edit is made.
