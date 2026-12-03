# C04 checkpoint 27 — target-row projector + voltage + the one physical character gives a no-replication Bessel map

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED exact target-side row-placement theorem for the paired B09 transform. Scalar eighth remains OPEN at the two-sided/exact-level operator composition.

Main's integrator theorem c594b063 proves the correct one-character paired-B09
spectral mechanism when the source row \(g\) and modular crossed level
\(\delta\) are frozen:

\[
\text{voltage Fourier}
\to
\alpha
\to
\lambda
\to
\chi(\lambda/\mu)
\to
\mu,
\]
followed by C08's fixed-source paired-phase fibre \(\le12\).

Its remaining placement problem is that
\[
q=\delta/g=1-h/g
\]
changes when the target original score row \(h\) changes.

The row \(h\) does **not** need to be copied as a slice label.

The physical covariance already contains the exact condition that the two
target chords belong to the same original score row. Insert that equality
by its genuine additive Fourier projector **before** the voltage/character
transform.

Then:

1. target-row Fourier fixes \(h\), hence \(q\);
2. voltage Fourier fixes the gap ratio \(\alpha\);
3. the one physical character fixes \(\theta=\lambda/\mu\);
4. \(q,\alpha\) fix \(\lambda\);
5. therefore \(\mu=\lambda/\theta\) is fixed;
6. C08 checkpoint 06 leaves at most \(12\) physical targets.

This yields a Bessel map with no target-row forward replication.

---

## 1. Setup

Fix one good prime
\[
p\equiv11\pmod{12}
\]
and one clean physical source chord
\[
c=(x,y).
\]

Its original score row
\[
g=g(c)=P(x)-P(y)\pmod p
\]
is nonzero and is a **vertex label** of \(c\).

For a clean physical target chord
\[
d=(z,w)
\]
put
\[
h(d)=P(z)-P(w)\pmod p.
\]

Work on the generic crossed branch
\[
h(d)\ne0,\qquad h(d)\ne g,
\]
and define
\[
\delta(c,d)=g-h(d),
\qquad
q(c,d)=\frac{\delta(c,d)}g=1-\frac{h(d)}g.
\tag{1}
\]

Let
\[
\alpha(c,d)=\frac{j(c)}{j(d)}\ne1,
\qquad
v(\alpha)=\frac1{\alpha-1}.
\tag{2}
\]

The first B09 phase is
\[
\boxed{
\lambda(c,d)
=
\lambda_q(\alpha)
=
(1-q)\alpha-\alpha^{-1}.
}
\tag{3}
\]

Let
\[
\mu(c,d)
\]
be the second B09 phase and
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d).
\tag{4}
\]

Restrict to
\[
\lambda\mu\ne0.
\]

All removed diagonal/zero-phase lanes are already separately Schur-paid in
main.

---

## 2. Three genuine orthogonal coordinates

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients, including any
exact lift, A02/B03 code, endpoint coefficient, or square-root row weight.

For
\[
\chi\in\widehat{\mathbf F_p^\times},
\qquad
\xi,\zeta\in\mathbf F_p,
\]
define
\[
\boxed{
B_{\chi,\xi,\zeta}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta(c,d))\,
e_p\!\bigl(\xi v(\alpha(c,d))+\zeta h(d)\bigr).
}
\tag{5}
\]

The two additive frequencies have different meanings:

- \(\xi\): the genuine B04 voltage projector already used in c594b063;
- \(\zeta\): the original target-score-row equality projector.

The second is not an invented edge label:
\[
1_{\{h(d_1)=h(d_2)\}}
=
\frac1p
\sum_{\zeta\in\mathbf F_p}
e_p\!\left(\zeta(h(d_1)-h(d_2))\right).
\tag{6}
\]

---

## 3. Exact Parseval identity

Expand the squared norm of (5) and sum over \(\zeta\).

Additive orthogonality forces
\[
h(d_1)=h(d_2)=:h.
\tag{7}
\]

Since the source \(c\) and hence \(g\) are fixed, (1) gives the same
\[
q=1-h/g
\tag{8}
\]
for both targets.

Now sum over \(\xi\).

Because
\[
\alpha\mapsto v(\alpha)=\frac1{\alpha-1}
\]
is injective on the retained chart,
\[
\alpha(d_1)=\alpha(d_2)=:\alpha.
\tag{9}
\]

Consequently (3) fixes the common first phase
\[
\lambda=\lambda_q(\alpha).
\tag{10}
\]

Finally sum over the one physical multiplicative character.

Character orthogonality forces
\[
\theta(d_1)=\theta(d_2)=:\theta.
\tag{11}
\]

Since \(\lambda\ne0\),
\[
\boxed{
\mu=\lambda/\theta
}
\tag{12}
\]
is also fixed.

Therefore
\[
\boxed{
\sum_{\chi,\xi,\zeta}
\|B_{\chi,\xi,\zeta}(c)\|^2
=
p^2(p-1)
\sum_{h,\alpha,\theta}
\left\|
\sum_{\substack{d:\\
h(d)=h\\
\alpha(c,d)=\alpha\\
\theta(c,d)=\theta}}
a_{c,d}
\right\|^2.
}
\tag{13}
\]

---

## 4. C08 constant fibre closes every surviving cell

A cell in (13) fixes

- the physical source chord \(c\);
- \(\lambda\) by (8)--(10);
- \(\mu\) by (12).

C08 checkpoint 06 gives
\[
\boxed{
\#\{d:c,\lambda,\mu\text{ fixed on the generic chart}\}\le12.
}
\tag{14}
\]

Hence Cauchy in every cell gives
\[
\boxed{
\sum_{\chi,\xi,\zeta}
\|B_{\chi,\xi,\zeta}(c)\|^2
\le
12p^2(p-1)
\sum_d\|a_{c,d}\|^2.
}
\tag{15}
\]

Direct-summing over physical sources is legitimate because \(c\) itself is
retained as an orthogonal coordinate:
\[
\boxed{
\sum_{c,\chi,\xi,\zeta}
\|B_{\chi,\xi,\zeta}(c)\|^2
\le
12p^2(p-1)
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{16}
\]

No target-row copy degree appears.

---

## 5. Insert the original reciprocal target-row weight before Fourier

Suppose the target record side carries the original row factor
\[
1/N_{h(d)}.
\]

On a target-row equality pair,
\[
\frac1{N_h}
=
\frac1{\sqrt{N_{h(d_1)}}}
\frac1{\sqrt{N_{h(d_2)}}}.
\tag{17}
\]

Thus define
\[
a_{c,d}
=
\frac{\widetilde a_{c,d}}{\sqrt{N_{h(d)}}}.
\tag{18}
\]

This is a vertex-attached weight and may be inserted **before** (5).

The row equality itself is then implemented by (6); no positive
conditioning on \(h\) is needed.

Equation (16) becomes
\[
\boxed{
\sum_{c,\chi,\xi,\zeta}
\|B_{\chi,\xi,\zeta}(c)\|^2
\le
12p^2(p-1)
\sum_{c,d}
\frac{\|\widetilde a_{c,d}\|^2}{N_{h(d)}}.
}
\tag{19}
\]

This preserves the exact original reciprocal row weight.

---

## 6. Correct normalization: row Fourier is unitary, not a second saving projector

There is one important normalization distinction.

The genuine B04 voltage coordinate is inserted in the scalar operator with
projector coefficient \(p^{-1}\), exactly as in main's theorem c594b063.
That is where the real squared-energy factor \(p^{-1}\) comes from.

By contrast, the target-row transform in (6) is being used here to
**orthogonalize an already-present row equality** and remove a slice-copy
map.  It is a Plancherel change of coordinates.  It must therefore be
normalized unitarily by \(p^{-1/2}\), not counted as a second independent
\(p^{-1}\) saving.

The character coordinate is normalized by \((p-1)^{-1/2}\).
Accordingly set
\[
\boxed{
\widetilde B_{\chi,\xi,\zeta}
=
\frac{
B_{\chi,\xi,\zeta}
}{
p^{3/2}\sqrt{p-1}
}.
}
\tag{20}
\]

Combining (19)--(20),
\[
\boxed{
\sum_{c,\chi,\xi,\zeta}
\|\widetilde B_{\chi,\xi,\zeta}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}
\frac{\|\widetilde a_{c,d}\|^2}{N_{h(d)}}.
}
\tag{21}
\]

At the critical first-prime scale
\[
p=n^{2+o(1)},
\]
this is the same genuine
\[
\boxed{
n^{-2+o(1)}
}
\tag{22}
\]
squared-energy saving as c594b063, but now **without freezing the target
row or modular ratio \(q\) before the transform**.

That is exactly the gain of this checkpoint: no extra power is claimed from
row Fourier.  The row coordinate is consumed by a unitary transform rather
than a vertex-to-slice replication map.

---

## 7. Why this directly addresses C05's forward-replication no-go

C05 checkpoint 04 identifies the dangerous map
\[
f(v)\mapsto(f(v))_{\xi\in\Xi(v)}
\]
and its norm
\[
\sup_v|\Xi(v)|^{1/2}.
\]

For the target-row coordinate, checkpoint 27 never constructs that map.

Instead,
\[
h(d)
\]
remains a function of the physical target vertex, and the required equality
of the two target rows is enforced by (6).

Thus the potentially large number of rows incident to one source chord is
not paid by triangle inequality or direct-sum copying.

Equation (21) is an averaged/Bessel substitute for precisely that forward
row-slice load.  It preserves the existing \(12/p\) spectral saving; it
does not manufacture an additional \(p^{-1}\).

---

## 8. Symmetric source-side statement

Reverse the crossed transition orientation.

The algebraic construction is orientation-symmetric at the level of the
crossed B09 transition, but this checkpoint only uses the direction for
which C08 checkpoint 06 is already stated: **fixed physical source,
variable target**.

A fully two-sided composition should either invoke the reversed C08 fibre
as a separately verified lemma or orient the negative crossed transition so
that its retained endpoint is again the fixed-source side.

Thus no unproved second Bessel map is claimed here.

---

## 9. Remaining integration task

Checkpoint 27 removes **original-row placement** from the list of reasons
the paired-B09 transform might replicate.

The remaining coordinates that still require an end-to-end operator audit
are:

1. the exact integer crossed level / quotient lift;
2. the pairing of the two opposite B09 transitions;
3. the alternate A01 first-prime projection;
4. finite A02 code/orientation multiplicity.

All of these are edge/tensor data, so they must either remain inside the
Hilbert coefficient or be enforced by genuine projectors before Cauchy.

The next task is to orient the two opposite crossed transitions so that the
proved fixed-source Bessel map applies to each tensor leg with the **shared
physical character quantifier handled correctly**, and then verify that the
exact opposite-lift constraint can remain as a Hilbert coordinate without a
new power-size copy map.

No global STATUS.md or HANDOFF.md edit is made.
