# Derivative common curves force a prefix-visible chord-slope supplier on the generic boundary

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved a generic boundary routing for the high-center target-resultant graph.  On the clean nonsplit/simple-boundary branch, a common source-chord component for two target-edge derivative maps forces equality of a literal one-chord invariant
\[
\lambda_q(a,v)=\frac{Q_\kappa(a,v)}{a-v}\pmod q
\]
between corresponding physical records.  That equality is itself a legal five-root q-side terminal: after the source quartet and one target root are exposed, the mate lies in at most two q-residue classes.  Thus the generic part of the dense target-resultant graph is already fifth-scale.  The live residual is reduced to bounded-degree split/tangent boundary carriers.

This continues
\`five-root-cross-base-derivative-resultant.md\` and
\`five-root-dense-target-resultant-graph.md\`.

## 1. Gap-sum coordinates and the exact one-port factorization

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\qquad
Q_\kappa(u,v)=u^2+uv+v^2+\kappa.
\]

For a source chord
\[
c=(x,y),\qquad
j=x-y,\qquad
s=x+y,\qquad
Q_c=Q_\kappa(x,y),
\]
and a target chord
\[
d=(a,v),\qquad
r=a-v,\qquad
t=a+v,\qquad
Q_d=Q_\kappa(a,v),
\]
the exact score differences are
\[
P_\kappa(x)-P_\kappa(y)=jQ_c,
\qquad
P_\kappa(a)-P_\kappa(v)=rQ_d.
\]

The additive one-port coordinate is
\[
\boxed{
\zeta(c,d)
=
\frac{r(jQ_c-rQ_d)}{j-r}.
}
\tag{1}
\]

The multiplicative coordinate from the physical B09 port admits the exact
factorization
\[
\boxed{
\nu(c,d)
=
\frac{
(a-x)Q_\kappa(a,x)\,(jQ_d-rQ_c)
}{
jQ_c\bigl((a-x)Q_\kappa(v,y)-(v-y)Q_\kappa(a,x)\bigr)
}.
}
\tag{2}
\]

Equation (2) follows by factoring
\[
P_\kappa(a)-P_\kappa(x)
=(a-x)Q_\kappa(a,x)
\]
and
\[
j^2Q_d-r(P_\kappa(x)-P_\kappa(y))
=j(jQ_d-rQ_c).
\]

The exact symbolic regression
\[
\texttt{experiments/five_root_derivative_boundary_slope.py}
\]
checks (2) directly.

Hence, on the clean nonzero denominator chart, the only three numerator
mechanisms for
\[
\nu(c,d)=0
\]
are
\[
\boxed{
a=x,\qquad
Q_\kappa(a,x)=0,\qquad
jQ_d=rQ_c.
}
\tag{3}
\]

On the globally q-root/q-score injective support used by the transverse
supplier, the first two mechanisms are forbidden between different
root-private records:

* \(a=x\) is a repeated q-root;
* \(Q_\kappa(a,x)=0\) with \(a\ne x\) gives
  \[
  P_\kappa(a)=P_\kappa(x),
  \]
  a forbidden signed score collision.

Thus the only live cross-record zero in (3) is
\[
\boxed{
\frac{Q_d}{r}
=
\frac{Q_c}{j}.
}
\tag{4}
\]

This motivates the physical chord invariant
\[
\boxed{
\lambda_q(d)
:=
Q_d/r\in\mathbf F_q
}
\tag{5}
\]
on the nonzero-gap q-unit chart.

## 2. The additive derivative is affine in one source cofactor

For one ordered target edge
\[
E=(d_1,d_2),
\qquad
d_i=(r_i,t_i)
\]
in gap-sum notation, put
\[
B_E(c)
=
\zeta(c,d_2)-\zeta(c,d_1).
\]

Using (1),
\[
\boxed{
B_E
=
A_E(j)Q_c+C_E(j),
}
\tag{6}
\]
where
\[
A_E(j)
=
\frac{(r_2-r_1)j^2}
{(j-r_1)(j-r_2)}
\tag{7}
\]
and
\[
C_E(j)
=
\frac{r_1^2Q_{d_1}}{j-r_1}
-
\frac{r_2^2Q_{d_2}}{j-r_2}.
\tag{8}
\]

Now take another target edge
\[
F=(e_1,e_2).
\]
The additive equality
\[
B_E(c)=B_F(c)
\tag{9}
\]
is therefore affine in
\[
Q_c
=
\frac{j^2+3s^2}{4}+\kappa.
\]

After clearing the four gap denominators, (9) has the form
\[
\boxed{
\alpha_{E,F}(j)s^2+\beta_{E,F}(j)=0
}
\tag{10}
\]
with bounded-degree coefficients polynomial in the four literal target
chords.

Thus the additive equality has at most two geometric source components.
The **split branch** is the bounded-degree target condition that
\[
-\beta_{E,F}/\alpha_{E,F}
\]
is a square in the rational function field
\[
\overline{\mathbf F_q}(j).
\]
Because all degrees are absolute, this square condition is expressible by
a finite bounded-degree list of coefficient/subresultant equations in the
target data.

It is not a formal identity.  The symbolic regression uses
\[
E=((11,7),(14,9)),
\qquad
F=((17,11),(20,13))
\]
and obtains
\[
\alpha(j)=-3j^2(2j-11)
\]
while the constant term is coprime to \(2j-11\).  Hence the resulting
rational function has odd valuation at \(j=11/2\) and is not a square.
This witness is independent of \(\kappa\).

## 3. Boundary points of a nonsplit additive equality curve

Assume now:

1. all four target chord gaps are nonzero;
2. the relevant gap \(r_i\) of \(E\) is not one of the two gaps of \(F\);
3. \(r_1\ne r_2\);
4. the additive equality (10) is geometrically nonsplit.

At
\[
j=r_1
\]
the pole of \(B_E\) is unique.  Multiplying (9) by
\[
j-r_1
\]
and taking \(j=r_1\) gives
\[
-r_1^2Q_c+r_1^2Q_{d_1}=0.
\]
Therefore the projective closure of the additive equality contains the two
source-chord points with
\[
\boxed{
j=r_1,\qquad Q_c=Q_{d_1}.
}
\tag{11}
\]

In source gap-sum coordinates these are the two chords
\[
d_1=(r_1,t_1)
\quad\text{and}\quad
d_1^\vee=(r_1,-t_1).
\]

Because the additive curve is geometrically irreducible on the nonsplit
branch, the component shared with the multiplicative equality contains the
ordinary boundary point
\[
c=d_1
\]
unless it lies in one of the standard denominator/tangent degeneracies.

The same conclusion holds at
\[
c=d_2.
\]

## 4. Simple-boundary multiplicative orders

Write
\[
M_E(c)=\nu(c,d_2)/\nu(c,d_1).
\]

At the boundary
\[
c=d_1,
\]
the self factor
\[
\nu(c,d_1)
\]
has a genuine zero on every ordinary transverse branch.  This can be seen
directly from (2): both
\[
a-x
\quad\text{and}\quad
jQ_d-rQ_c
\]
vanish, while the physical denominator loses only one generic order.

Equivalently, on the exact same-gap line \(j=r_1\),
\[
\nu(c,d_1)
=
\frac{
(s-t_1)
\bigl(4\kappa+3r_1^2+3r_1s+3r_1t_1+s^2+st_1+t_1^2\bigr)
}{
2r_1(4\kappa+r_1^2+3s^2)
},
\tag{12}
\]
so the self chord has a simple zero at \(s=t_1\) away from a finite
bounded-degree tangent/denominator locus.

Assume additionally the **simple-boundary clean conditions**:

* no standard one-port denominator vanishes at these boundary points;
* the self zero in (12) is simple along the additive component;
* the other chord of the same edge does not vanish there.

The last item is exactly the exclusion of the internal slope collision
\[
\lambda_q(d_1)=\lambda_q(d_2),
\tag{13}
\]
apart from the already removed root/score aliases in (3).

Then
\[
M_E
\]
has a simple pole at \(c=d_1\), and a simple zero at \(c=d_2\).

Failure of simple boundary is again a bounded-degree target/tangent
condition: substitute the local implicit tangent of (10) into the first
nonzero coefficient of (2) and clear denominators.  It is not a formal
identity, by (12).

## 5. A common full-derivative curve forces ordered lambda matching

Assume the hypotheses of §§3--4 and suppose the full derivative equality
\[
\boxed{
\mathcal D_E(c)
=
\mathcal D_F(c)
}
\tag{14}
\]
holds identically on the nonsplit additive component, where
\[
\mathcal D_E=(B_E,M_E).
\]

At
\[
c=d_1
\]
the left multiplicative ratio has a pole.  Hence
\[
M_F(c)
=
\frac{\nu(c,e_2)}{\nu(c,e_1)}
\]
must have a pole at the same point.

The target records are root-private and globally q-score clean, so the first
two zero mechanisms in (3) are impossible for \(\nu(d_1,e_1)\).
Therefore its denominator factor must vanish through (4):
\[
r_1Q_{e_1}-r(e_1)Q_{d_1}=0.
\]
Equivalently,
\[
\boxed{
\lambda_q(e_1)
=
\lambda_q(d_1).
}
\tag{15}
\]

Likewise at
\[
c=d_2
\]
the ratio \(M_E\) has a simple zero, forcing the numerator of \(M_F\) to
vanish.  The same clean-factor argument gives
\[
\boxed{
\lambda_q(e_2)
=
\lambda_q(d_2).
}
\tag{16}
\]

Thus on the generic nonsplit/simple-boundary branch:
\[
\boxed{
\mathcal D_E\text{ and }\mathcal D_F
\text{ share a source curve}
\Longrightarrow
(\lambda_q(d_1),\lambda_q(d_2))
=
(\lambda_q(e_1),\lambda_q(e_2)).
}
\tag{17}
\]

No prime-product or modular-to-integer promotion is used.

## 6. Gap collisions and internal lambda collisions are already five-root suppliers

Two apparent exceptions in the proof are actually easier.

### Cross-record gap collision

If a source chord
\[
d=(a_0,v_0)
\]
and a target chord
\[
e=(a,v)
\]
on the same exact scalar level satisfy
\[
a-v\equiv a_0-v_0\pmod q,
\tag{18}
\]
then the complete source quartet knows the right side.  After exposing the
target root \(a\),
\[
v
\equiv
a-(a_0-v_0)
\pmod q
\]
is fixed.  Global q-root injectivity gives at most one retained physical
mate.

### Chord-lambda collision

If instead
\[
\lambda_q(e)=\lambda_q(d)=:\lambda,
\tag{19}
\]
then after exposing \(a\) the target mate satisfies
\[
Q_\kappa(a,v)=\lambda(a-v).
\]
That is
\[
\boxed{
v^2+(a+\lambda)v+(a^2+\kappa-\lambda a)
\equiv0\pmod q.
}
\tag{20}
\]
Hence there are at most two q-residue possibilities for \(v\), and global
q-root injectivity gives \(O(1)\) retained physical mates.

Once \(v\) is fixed, the exact nonzero scalar level fixes the opposite
binary pair score.  The uniform exact binary pair-score fibre theorem gives
\[
M^{o(1)}
\]
actual completions, including the transformed zero-score case.

Therefore both (18) and (19) are legitimate q-side five-root terminals:
\[
\boxed{
\text{one full source quartet}
+\text{one target root}
+\text{gap or }\lambda_q\text{ match}
\Longrightarrow
M^{o(1)}
\text{ target completions}.
}
\tag{21}
\]

This supplier is genuinely independent of the disproved native-p raw-moment
menu.

## 7. Consequence for the dense target-resultant graph

Return to the high-center dense q-exceptional graph from
\`five-root-dense-target-resultant-graph.md\`.

An edge joins two horizontal bases
\[
R,\ T.
\]
Its two target-edge pairs are
\[
E=(d_R,d_{R+d_*}),
\qquad
F=(d_T,d_{T+d_*}).
\]

On the generic nonsplit/simple-boundary branch, (17) gives in particular
\[
\boxed{
\lambda_q(d_R)
=
\lambda_q(d_T).
}
\tag{22}
\]

The records \(R,T\) lie on the same exact nonzero scalar strip.  Hence (22)
is exactly the five-root terminal (21), with \(R\) as the complete source
quartet and one root of \(T\) as the fifth root.

So every generic q-exceptional edge is already a paid projected pair.

The same is true if a cross-gap collision occurs, or if an internal
horizontal \(\lambda_q\)-collision occurs: those are even more direct
instances of (21).

Thus the previously broad dense target-resultant residual collapses to the
following bounded-degree target lanes:

1. **geometrically split additive equality** in (10);
2. **simple-boundary failure / tangent degeneracy**;
3. the finite standard denominator/role charts.

All root-repeat and signed-score-alias lanes are already absent from the
globally clean support.

## 8. Updated high-center P0

The generalized high-center supplier problem is no longer the full
eight-divisor system on the generic target-resultant graph.

The remaining target is:

> pay or classify the bounded-degree **split additive / boundary-tangent
> carrier** on pairs of horizontal target edges.

Outside that carrier, center replication has now produced a real
prefix-visible q-side five-root supplier through the physical invariant
\[
\lambda_q=\frac{Q_\kappa(a,v)}{a-v}.
\]

This is the desired kind of independent supplier: it is read from the
complete source quartet, predicts the mate of the fifth target root with
bounded residue multiplicity, preserves the original physical records, and
never assumes a short raw menu at the old native prime.
