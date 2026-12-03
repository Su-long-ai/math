# C03 checkpoint 54 — the full one-port \((\mathcal W,\theta)\) map is generically finite for every live source

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED global one-port algebraic independence / retyping of the final \(p^{-1}\) problem. Scalar eighth remains OPEN at the two-port product-set expansion step.

The final \(p^{-1}\) saving identified in C08 checkpoint 25 cannot come from another fixed-boundary completion theorem. A natural next question is whether one **single** physical port already collapses its two-variable target chord
\[
d=(z,w)
\]
to a one-dimensional joint label
\[
(\mathcal W(c,d),\theta(c,d)).
\]

It does not.

For every live source chord \(c=(x,y)\) with \(x\ne y\), the rational map
\[
\boxed{
\Phi_c:\ (z,w)\longmapsto
\bigl(\mathcal W(c;z,w),\,\theta(c;z,w)\bigr)
}
\tag{1}
\]
has nonzero Jacobian and is therefore dominant / generically finite.

This is stronger than the fixed-boundary theorems: the first target root \(z\) is now allowed to vary.

Consequently the last global obstruction is not hidden one-port multiplicity. It is the expansion of two generically finite one-port image sets under the two-port group law
\[
(Z,Q)
=
(\epsilon_1\mathcal W_1+\epsilon_2\mathcal W_2,\,
 \theta_1^{\epsilon_1}\theta_2^{\epsilon_2}).
\]

## 1. Exact one-port functions

Work after depression:
\[
P_\kappa(T)=T^3+\kappa T.
\]

Fix a live source chord
\[
c=(x,y),
\qquad
j=x-y\ne0,
\]
with nonzero source score
\[
G=P_\kappa(x)-P_\kappa(y)\ne0.
\]

For a variable target chord
\[
d=(z,w),
\qquad
q=z-w,
\]
put
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

The genuine level-weighted B04 voltage is
\[
\boxed{
\mathcal W(c;z,w)
=
\bigl(G-[P_\kappa(z)-P_\kappa(w)]\bigr)
\frac{z-w}{j-z+w}.
}
\tag{2}
\]

The exact B09 phases simplify to
\[
\boxed{
\lambda(c;z,w)
=
\frac{jQ(z,w)}{G}
-\frac{z-w}{j},
}
\tag{3}
\]
and
\[
\boxed{
\mu(c;z,w)
=
\frac{Q(w,y)}{Q(z,x)}
-\frac{w-y}{z-x}.
}
\tag{4}
\]

The actual single-character label is
\[
\boxed{
\theta(c;z,w)=\lambda/\mu.
}
\tag{5}
\]

All statements below are on the usual live chart where the displayed denominators and both B09 phases are nonzero.

## 2. Degree ledger

After cancellation, write
\[
\mathcal W=\frac{N_{\mathcal W}}{D_{\mathcal W}},
\qquad
\theta=\frac{N_\theta}{D_\theta}.
\]

Direct expansion gives
\[
\deg_{z,w}N_{\mathcal W}=4,
\qquad
\deg_{z,w}D_{\mathcal W}=1,
\tag{6}
\]
and
\[
\deg_{z,w}N_\theta=5,
\qquad
\deg_{z,w}D_\theta=3.
\tag{7}
\]

Hence a generic prescribed label
\[
(\mathcal W,\theta)=(H,C)
\]
is cut out by one degree-\(\le4\) and one degree-\(\le5\) plane equation.

If the two equations have no common component, Bézout gives
\[
\boxed{
\#\Phi_c^{-1}(H,C)\le20.
}
\tag{8}
\]

## 3. The Jacobian is never identically zero on a live source

Consider
\[
J_c(z,w)
=
\det
\frac{\partial(\mathcal W,\theta)}
     {\partial(z,w)}.
\tag{9}
\]

After combining denominators and cancelling common factors, write
\[
J_c(z,w)=\frac{\mathcal J_c(z,w)}{\mathcal D_c(z,w)}.
\]

The numerator has total degree
\[
\deg_{z,w}\mathcal J_c=11.
\]

Its degree-\(11\) homogeneous part factors exactly as
\[
\boxed{
\begin{aligned}
\mathcal J_c^{[11]}(z,w)
={}&
3(x-y)\,
z^3(z-w)^3
(z^2+zw+w^2)\\
&\times
\bigl(
z^3-2w^3-2w^2z-2wz^2
\bigr).
\end{aligned}
}
\tag{10}
\]

The coefficient of \(z^{11}\) is simply
\[
\boxed{3(x-y).}
\tag{11}
\]

Since the live source has
\[
x\ne y
\]
and the active primes have characteristic \(>3\),
\[
\mathcal J_c\not\equiv0.
\tag{12}
\]

Therefore
\[
\boxed{
d\mathcal W\wedge d\theta\not\equiv0
}
\tag{13}
\]
for every live source chord.

Equivalently,
\[
\mathcal W,\theta
\]
are algebraically independent in
\[
\overline{\mathbf F}_p(z,w).
\]

So \(\Phi_c\) is dominant and generically finite.

No genericity condition on the source beyond the existing live conditions is required.

## 4. Generic one-port label fibre is absolute

By generic finiteness, there is a Zariski-open subset
\[
\Omega_c
\subset
\mathbf A^1\times\mathbf G_m
\]
such that every label in \(\Omega_c\) has zero-dimensional fibre.

Using (6)--(8),
\[
\boxed{
(H,C)\in\Omega_c
\Longrightarrow
\#\Phi_c^{-1}(H,C)\le20.
}
\tag{14}
\]

Thus allowing the graph boundary root to vary does **not** restore an \(n\)- or \(p\)-scale generic fibre.

This is a genuinely stronger statement than C04 checkpoint 39's fixed-boundary fibre theorem.

## 5. Positive-dimensional fibres occur only over \(O(1)\) exceptional labels

Because \(\Phi_c\) is a dominant generically finite rational map between two irreducible surfaces of bounded degree, the set of target labels with positive-dimensional fibre is finite.

Indeed, if a positive-dimensional family of target labels had one-dimensional fibres, its preimage would have dimension at least \(2\), hence would be dense in the irreducible two-dimensional source, contradicting generic finiteness.

The number and degree of contracted source curves are bounded solely in terms of the degrees in (6)--(7). Hence
\[
\boxed{
\#\{(H,C):
\dim \Phi_c^{-1}(H,C)\ge1\}
=O_P(1).
}
\tag{15}
\]

Every such fibre is contained in the critical divisor
\[
\mathcal J_c(z,w)=0
\]
plus the bounded denominator divisor.

## 6. Intersection with an arbitrary physical root product

Let \(A\) be the physical root set, \(|A|=n\).

For any fixed bounded-degree algebraic curve
\[
\Gamma\subset\mathbf A^2,
\]
\[
\#(\Gamma\cap(A\times A))
\ll_P n.
\tag{16}
\]

Proof: for each \(z\in A\), a nonvertical component contributes at most its degree many \(w\)'s; every vertical component contributes at most \(n\) points, and there are only \(O_P(1)\) such components.

Therefore all positive-dimensional exceptional fibres together contain only
\[
\boxed{O_P(n)}
\tag{17}
\]
physical target chords.

Consequently, for any live physical target family
\[
\mathcal D\subseteq A^2
\]
attached to one fixed source,
\[
\boxed{
|\Phi_c(\mathcal D)|
\ge
\frac{|\mathcal D|-O_P(n)}{20}.
}
\tag{18}
\]

Thus any source with superlinear target-chord degree automatically has comparably large genuine joint \((\mathcal W,\theta)\)-support.

## 7. Why this still does not supply the final \(p^{-1}\)

A C08 two-port walk uses two independent target chords
\[
d_1,d_2
\]
attached to the two fixed center ports.

Let
\[
S_i
=
\Phi_{c_i}(\mathcal D_i)
\subset
\mathbf G_a\times\mathbf G_m.
\]

The walk label is the group product
\[
\boxed{
(Z,Q)
=
s_1^{\epsilon_1}s_2^{\epsilon_2}
}
\tag{19}
\]
under
\[
(H,\nu)\cdot(H',\nu')
=
(H+H',\nu\nu').
\]

Checkpoint 54 proves that each \(S_i\) already reflects the true two-dimensional target variables without hidden generic collapse.

But the final label support is
\[
S_1^{\epsilon_1}S_2^{\epsilon_2}.
\]

Two sets of size \(\asymp p\) in a group of size \(\asymp p^2\) can have product set only \(\asymp p\) if they concentrate on a common one-dimensional subgroup/coset or graph-like approximate subgroup.

That is exactly the checkpoint-53 sharpness model.

Therefore the remaining \(p^{-1}\) is now retyped as:

\[
\boxed{
\text{product-set expansion of the two physical one-port images }
S_1,S_2
\subset \mathbf G_a\times\mathbf G_m.
}
\tag{20}
\]

It is not a one-port fibre problem.

## 8. Exact next target

The next theorem should classify the non-expanding case.

A sufficient form is:

> If
> \[
> |S_1^{\epsilon_1}S_2^{\epsilon_2}|
> \le
> p^{1+o(1)}
> \]
> while
> \[
> |S_1|,|S_2|\ge p^{1-o(1)},
> \]
> then a power fraction of each one-port image lies in a common translate of a one-dimensional algebraic subgroup of
> \[
> \mathbf G_a\times\mathbf G_m.
> \]

The one-dimensional connected algebraic subgroups of
\[
\mathbf G_a\times\mathbf G_m
\]
must then be classified against the explicit physical map \(\Phi_c\).

Because there is no nontrivial algebraic group homomorphism
\[
\mathbf G_a\to\mathbf G_m
\quad\text{or}\quad
\mathbf G_m\to\mathbf G_a
\]
in characteristic \(p\) on the present bounded-degree prime range, the expected connected subgroup candidates are the coordinate factors
\[
\mathbf G_a\times\{1\},
\qquad
\{0\}\times\mathbf G_m,
\]
up to translates.

Those correspond exactly to concentration of one of the two physical invariants and should be testable against the existing voltage-fibre / quotient-phase-fibre theorems.

Turning this expectation into a quantitative weighted approximate-subgroup statement is the new global task.

## 9. Verdict

**PROVED:** for every live source chord, the full target-chord map
\[
d\mapsto(\mathcal W,\theta)
\]
is generically finite with generic fibre at most \(20\).

**PROVED:** only \(O_P(n)\) physical target chords can lie in positive-dimensional exceptional fibres for one source.

**CONSEQUENCE:** hidden one-port multiplicity cannot explain the final \(p^{-1}\) gap.

**EXACT LIVE TARGET:** two-port product-set / approximate-subgroup expansion in
\[
\mathbf G_a\times\mathbf G_m.
\]

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
