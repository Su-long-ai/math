# C05 checkpoint 09 — true multi-level voltage plus shared B09 quotient has absolute cross-row fibre

**Status: PROVED absolute cross-row fibre and row-global zero-voltage transform. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C01's corrected carrier ledger identifies one remaining local placement loss:
the physical shared-character × voltage theorem was applied after fixing the
source row \(g\) and crossed residue
\[
\delta=g-h.
\]
Promoting \(\delta\) to an orthogonal output coordinate is not free because
one source record may see many target rows.

The multi-level B04 carrier shows the correct coordinate to retain is not
\(\delta\) itself but the **actual edge voltage contribution**
\[
\boxed{
\zeta
=
\delta\,v(\alpha)
=
\frac{\delta}{\alpha-1},
}
\qquad
v(\alpha)=\frac1{\alpha-1}.
\]

This checkpoint proves that \(\delta\) need not be fixed.

For the depressed cubic \(P_\kappa(X)=X^3+\kappa X\), on the generic
crossed-row chart
\[
p>3,\qquad
\delta\ne0,\qquad
\alpha\ne1,\qquad
\lambda\mu\ne0,
\]
fix

- one physical source chord \(c\);
- one nonzero actual local multi-level voltage value \(\zeta\);
- the actual single-character B09 quotient phase
  \[
  \vartheta=\lambda/\mu.
  \]

Then, **across all target rows, all crossed residues and all gap ratios**,
there are at most
\[
\boxed{60}
\]
target residue chords.

Consequently the genuine zero-voltage common-boundary carrier admits the
row-global normalized Hilbert estimate
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde{\mathcal B}_{\chi,\xi}(c)\|_2^2
\le
\frac{60M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|_2^2,
}
\]
where the additive Fourier frequency acts on the **true**
multi-level edge contribution
\[
\zeta(c,d)=t_e\,r_e/h_e\pmod p,
\]
not on \(v(\alpha)\) after a fixed-\(\delta\) reparameterization.

This removes the forward row-to-\(\delta\) copy map on the zero-voltage
carrier.  Prefix/closing-edge replication remains a separate issue and is
handled by C01's packing/book dichotomy.

---

## 1. Midpoint-gap coordinates

Work over a field of characteristic \(p>3\) and write
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix the source chord
\[
c=(x,y)
=
\left(m+\frac j2,m-\frac j2\right),
\qquad
j\ne0.
\]

Put
\[
\boxed{
G=j^2+4\kappa+12m^2.
}
\]
Its source row is
\[
\boxed{
g=P(x)-P(y)=\frac{jG}{4}.
}
\]
The generic source-row chart has
\[
jG\ne0.
\]

Write a variable target chord as
\[
d=(z,w)
=
\left(n+\frac r2,n-\frac r2\right),
\qquad r\ne0.
\]
Introduce the physical gap ratio
\[
\boxed{
a=\alpha=\frac jr\in\mathbf F_p^\times.
}
\]
Thus
\[
r=\frac ja.
\]

The target row is
\[
h=P(z)-P(w)
=
\frac{j}{4a^3}
\left(
j^2+4a^2\kappa+12a^2n^2
\right).
\]

Set
\[
\delta=g-h.
\]

---

## 2. Use the actual multi-level edge voltage, not a fixed-row proxy

For one crossed B04/B09 edge,
\[
v(\alpha)
=
\frac{r}{j-r}
=
\frac1{a-1}.
\]

Modulo the first prime, the exact crossed level is
\[
t_e\equiv\delta\pmod p.
\]

Therefore the true local coefficient in the multi-level voltage is
\[
\boxed{
\zeta
=
t_ev(\alpha)
\equiv
\frac{\delta}{a-1}
\pmod p.
}
\tag{1}
\]

On the crossed-row live branch,
\[
\delta\ne0,\qquad a\ne1,
\]
so automatically
\[
\boxed{\zeta\ne0.}
\tag{2}
\]

Fix a prescribed nonzero \(\zeta\).

Equation (1) is equivalent to
\[
h=g-\zeta(a-1).
\tag{3}
\]

Substituting the midpoint-gap formulas and clearing denominators gives the
quadratic target-midpoint equation
\[
\boxed{
\begin{aligned}
E_\zeta(a,n)
={}&
a^3jG
-4a^3(a-1)\zeta\\
&-j^3-4a^2j\kappa-12a^2jn^2
=0.
\end{aligned}
}
\tag{4}
\]

For every fixed \(a\ne0\), the coefficient of \(n^2\) is
\[
-12a^2j\ne0.
\]
Hence
\[
\boxed{
E_\zeta(a,n)=0
\Longrightarrow
\#\{n\}\le2
}
\tag{5}
\]
after \(a\) is known.

The remaining task is to show that the actual B09 quotient phase leaves only
boundedly many \(a\)'s.

---

## 3. First B09 phase after fixing the true voltage

The first crossed B09 phase is
\[
\lambda
=
a\left(1-\frac{\delta}{g}\right)-a^{-1}.
\]

Using
\[
\delta=\zeta(a-1)
\]
and
\[
g=jG/4,
\]
we get the exact one-variable formula
\[
\boxed{
\lambda(a)
=
a-a^{-1}
-
\frac{4a(a-1)\zeta}{jG}.
}
\tag{6}
\]

Thus after fixing the source chord and the true multi-level voltage,
\(\lambda\) already depends only on the gap ratio \(a\), even though the
target row is completely free.

---

## 4. Cleared formula for the second B09 phase

For reference, define
\[
\beta=\frac{z-x}{w-y},
\qquad
\rho=P(z)-P(x).
\]
The second B09 phase is
\[
\mu
=
\beta\left(1+\frac{\delta}{\rho}\right)-\beta^{-1}.
\]

In the midpoint-gap variables one may write
\[
\boxed{
\mu(a,n)
=
\frac{2j\,M(a,n)}
{D_1(a,n)D_2(a,n)},
}
\tag{7}
\]
where
\[
\boxed{
D_1
=
aj+2am-2an-j,
}
\tag{8}
\]
\[
\boxed{
\begin{aligned}
D_2
={}&
a^2j^2+4a^2jm+2a^2jn
+4a^2\kappa+4a^2m^2\\
&+4a^2mn+4a^2n^2
+aj^2+2ajm+4ajn+j^2,
\end{aligned}
}
\tag{9}
\]
and
\[
\boxed{
\begin{aligned}
M
={}&
a^3j^2+4a^3\kappa-4a^3m^2
+8a^3mn+8a^3n^2\\
&-4a^2\kappa-8a^2m^2
-8a^2mn+4a^2n^2-j^2.
\end{aligned}
}
\tag{10}
\]

These identities are obtained by direct substitution in the B09 definition.
The generic chart deletes the zeros of the displayed physical denominators;
clearing them below can only add spurious algebraic solutions and therefore
is safe for an upper bound.

It is also convenient to use the unreduced first-phase numerator
\[
\boxed{
L
=
4a^2\kappa+12a^2n^2
-aj^2-4a\kappa-12am^2+j^2,
}
\tag{11}
\]
for which
\[
\lambda=\frac{L}{a^2G}.
\tag{12}
\]

---

## 5. Fix the actual shared-character quotient

Fix
\[
\boxed{
\vartheta=\lambda/\mu\ne0.
}
\]

After clearing denominators, every physical target satisfies
\[
\boxed{
T_\vartheta(a,n)
:=
L\,D_1D_2
-
2j\vartheta\,a^2G\,M
=
0.
}
\tag{13}
\]

Thus every target lies in the affine intersection
\[
E_\zeta(a,n)=0,
\qquad
T_\vartheta(a,n)=0.
\tag{14}
\]

The key point is that this system has no positive-dimensional component for
any live value of \(\zeta\).

---

## 6. Universal resultant: degree 30 with nonzero leading coefficient

Take the resultant in the target midpoint:
\[
\boxed{
R_{\zeta,\vartheta}(a)
=
\operatorname{Res}_n
\left(
E_\zeta(a,n),
T_\vartheta(a,n)
\right).
}
\tag{15}
\]

Direct polynomial elimination gives
\[
\boxed{
\deg_a R_{\zeta,\vartheta}\le30.
}
\tag{16}
\]

More importantly, its top coefficient is independent of
\[
j,m,\kappa,\vartheta
\]
and equals
\[
\boxed{
[a^{30}]R_{\zeta,\vartheta}
=
-2^{20}3^2\,\zeta^5.
}
\tag{17}
\]

Because
\[
p>3,\qquad \zeta\ne0,
\]
this coefficient never vanishes on the live chart.  Therefore
\[
\boxed{
R_{\zeta,\vartheta}(a)
\not\equiv0
}
\tag{18}
\]
for every physical source chord and every prescribed live
\((\zeta,\vartheta)\).

Hence there are at most
\[
\boxed{30}
\tag{19}
\]
possible values of \(a\) over the algebraic closure, counting
multiplicity.

Combining with (5):
\[
\boxed{
\#\{(a,n):
E_\zeta=T_\vartheta=0\}
\le60.
}
\tag{20}
\]

Each \((a,n)\) fixes
\[
r=j/a,\qquad
z=n+r/2,\qquad
w=n-r/2,
\]
so this is also an absolute target-chord bound.

Endpoint-set membership, exact integer lifts, A02/B03 labels and all support
cleanups only decrease the fibre.

At critical height the usual residue-to-physical lifting convention changes
the constant only by \(M^{o(1)}\).

---

## 7. Row-global shared-character × true-voltage Plancherel

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients on the generic
crossed-edge chart, with **no target-row or crossed-residue block fixed**.

Define the true local multi-level voltage coordinate
\[
\zeta(c,d)
=
t_e(c,d)\frac{r(c,d)}{h_{\rm def}(c,d)}
\pmod p.
\]

Define
\[
\boxed{
\mathcal B_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta(c,d))\,
e_p\!\left(\xi\zeta(c,d)\right),
}
\tag{21}
\]
where
\[
\theta=\lambda/\mu
\]
is the actual single B09 character coordinate.

Additive Parseval fixes \(\zeta\); multiplicative orthogonality fixes
\(\theta\).  By (20), each resulting physical cell has multiplicity at most
\(60M^{o(1)}\). Therefore
\[
\boxed{
\sum_{\chi,\xi}
\|\mathcal B_{\chi,\xi}(c)\|_2^2
\le
60M^{o(1)}p(p-1)
\sum_d\|a_{c,d}\|_2^2.
}
\tag{22}
\]

On a genuine modular zero-voltage common-boundary carrier, the Fourier
projector contributes the physical amplitude \(1/p\).  With the usual
character normalization define
\[
\widetilde{\mathcal B}_{\chi,\xi}
=
\frac{\mathcal B_{\chi,\xi}}
{p\sqrt{p-1}}.
\]
Then
\[
\boxed{
\sum_{\chi,\xi}
\|\widetilde{\mathcal B}_{\chi,\xi}(c)\|_2^2
\le
\frac{60M^{o(1)}}p
\sum_d\|a_{c,d}\|_2^2.
}
\tag{23}
\]

Now direct-sum over every physical source chord \(c\):
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde{\mathcal B}_{\chi,\xi}(c)\|_2^2
\le
\frac{60M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|_2^2.
}
\tag{24}
\]

No \(h\), \(\delta\), \(q=\delta/g\), \(\alpha\), or exact record level is
promoted to an orthogonal output coordinate.

---

## 8. Exact impact on the C01 row-pair correction

C01's row-pair correction identified the forward copy
\[
q\longmapsto(q,\delta)
\]
as a live non-isometric map.

Equation (24) avoids that map entirely.

The actual carrier coordinate is
\[
\boxed{
\zeta
=
\delta\,v(\alpha),
}
\]
and the pair
\[
(\zeta,\theta)
\]
already has absolute physical fibre after one source chord is fixed.

Therefore on the genuine zero-voltage common-boundary carrier:

\[
\boxed{
\text{fixed }(g,\delta)\text{ block}
\quad\text{is unnecessary.}
}
\]

The physical source coefficient is not copied once per target row.

This strictly strengthens the previous fixed-\((g,\delta)\)
\(12/p\) theorem:
the local constant changes from \(12\) to \(60\), but the entire forward
row-pair replication map disappears.

---

## 9. What remains

This checkpoint does **not** turn the whole covariance into a zero-voltage
carrier.  C08's counterexample still proves that an arbitrary A01/A04 atom
has no automatic voltage projector.

The current weighted common-boundary program is therefore still required.

On its modular zero-voltage branch, however, the spectral step is now
row-global.  The remaining zero-voltage placement issue is only
prefix/closing-edge replication, for which C01 has the exact packing/book
dichotomy.

The complementary nonzero-voltage branch remains a return-germ/multiplier
problem.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
