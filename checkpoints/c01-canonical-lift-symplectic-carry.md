# C01 checkpoint 08 — exact carry quotient is the symplectic area of the canonical two-representative lift code

**Status: PROVED exact arithmetic bridge.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint combines C01's all-\(t\) fan-load residual with C04's
canonical two-representative B03 code.

For one cleaned p-unit four-root transition write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
so
\[
t=jq-j'q',\qquad p\mid t.
\]

Let \(a\in\{1,\ldots,p-1\}\) be the canonical residue with
\[
j\equiv a j'\pmod p,\qquad q'\equiv a q\pmod p.
\]

C04 checkpoint 04 attaches the two deterministic primitive directions
\[
(1,a),\qquad (1,a-p)
\]
and their exact lifts
\[
U_0=\frac{j-a j'}p,\qquad
V_0=\frac{q'-a q}p,
\tag{1}
\]
\[
U_1=\frac{j-(a-p)j'}p,\qquad
V_1=\frac{q'-(a-p)q}p.
\tag{2}
\]

## 1. The second representative is an exact translate by the physical chord invariants

Subtracting (1) from (2),
\[
\boxed{
U_1-U_0=j',\qquad V_1-V_0=q.
}
\tag{3}
\]

Thus if
\[
L_0=(U_0,V_0),\qquad L_1=(U_1,V_1),
\]
then the displacement is exactly
\[
\boxed{L_1-L_0=(j',q).}
\tag{4}
\]

C04 already uses (3) to recover all four exact chord invariants.  The
additional observation is that the original exact carry is the oriented area
of this canonical lift pair.

## 2. Exact determinant identity

Using (1),
\[
U_0q-j'V_0
=
\frac{(j-aj')q-j'(q'-aq)}p
=
\frac{jq-j'q'}p.
\]
By (3),
\[
U_0V_1-U_1V_0
=
U_0(V_0+q)-(U_0+j')V_0
=
U_0q-j'V_0.
\]

Therefore
\[
\boxed{
K:=\frac tp
=
U_0V_1-U_1V_0
=
\det
\begin{pmatrix}
U_0&V_0\\
U_1&V_1
\end{pmatrix}.
}
\tag{5}
\]

This is an exact integer identity, not merely a congruence.

Equivalently,
\[
\boxed{t=p\,\omega(L_0,L_1)}
\tag{6}
\]
for the standard symplectic form
\[
\omega((u,v),(u',v'))=uv'-u'v.
\]

The residue-direction parameter \(a\) disappears completely from the final
area formula after the exact lifts are formed.

## 3. Alternate B09/A01 atom: the two sides have opposite lift area

For C01's alternate matching,
\[
T(\widehat U_0)-T(\widehat V_0)=t,
\qquad
T(\widehat U_1)-T(\widehat V_1)=-t.
\]

Attach the canonical two-representative code separately to these two
p-unit transitions, with the orientation chosen consistently with their
levels.  Their exact lift areas satisfy
\[
\boxed{
\omega(L_0^{(+)},L_1^{(+)})=K,\qquad
\omega(L_0^{(-)},L_1^{(-)})=-K.
}
\tag{7}
\]

Hence one endpoint-disjoint C01 atom is not merely a pair of transitions
sharing a prime divisor.  It is a pair of canonical integer lift segments
with **opposite exact symplectic area**.

This keeps the exact \(t\)-coordinate automatically:
\[
t=pK.
\]

## 4. The all-\(t\) fan-load is an area-matching problem

Fix a compressed alternate inner endpoint \(V\).  C01 checkpoint 05 shows
that on a dyadic row block \(N_g\asymp G,\ N_h\asymp H\),
\[
D_{G,H}(V)\ll M^{o(1)}\frac n{GH},
\]
and checkpoint 07 shows that simply direct-summing the exact \(t\)'s cannot
improve this: the endpoint coefficient is duplicated over the nonempty
\(t\)-slices.

Using (5), the exact-level matching may instead be written as
\[
\boxed{
\omega(L_0^{(+)},L_1^{(+)})
+
\omega(L_0^{(-)},L_1^{(-)})=0.
}
\tag{8}
\]

Thus the residual all-\(t\) aggregation is exactly a **matched determinant
energy** between two canonical lift families attached to the same
compressed inner endpoint.

A fixed exact \(K\) still has only \(M^{o(1)}\) reverse physical
completions, by the already-proved fixed-\(t\) pair-score fibre theorem.
The hard case is therefore many distinct determinant values \(K\), not a
large fibre at one \(K\).

## 5. Compatibility with the canonical-code fibre theorem

C04 checkpoint 04 proves that the full code
\[
\mathfrak L_p=(a,U_0,V_0,U_1,V_1)
\]
has absolute physical fibre at most four.

Equation (5) says \(K\) is a deterministic polynomial function of this
code.  Therefore no new multiplicity is introduced by adjoining \(K\):
\[
\boxed{
(a,U_0,V_0,U_1,V_1,K)
\longmapsto
\text{physical transition}
\quad\text{has fibre }\le4.
}
\tag{9}
\]

Conversely, forgetting the four lift coordinates and retaining only \(K\)
can have large fibres.  So a determinant-energy argument must keep at least
part of the canonical lift code until after cancellation/orthogonality is
used.

## 6. Exact interface to B01 phase/lift spread

The first canonical line label is
\[
(1,a,U_0),
\]
and C04/B01 show that on a fixed \((p,t)\) family of size
\(n^{1+\sigma-o(1)}\), either

- the phase
  \[
  \lambda=a-a^{-1}\pmod p
  \]
  has \(n^{\sigma/2-o(1)}\) distinct values, or
- the exact first lift \(U_0\) has \(n^{\sigma/2-o(1)}\) distinct values.

Checkpoint 08 adds the exact constraint
\[
\boxed{
K=U_0V_1-U_1V_0.
}
\tag{10}
\]

So on the lift-rich branch the matching to the opposite side is a genuine
integer determinant equation in a coordinate already known to spread.
On the phase-rich branch the determinant equation is accompanied by many
distinct \(a-a^{-1}\) phases.

This is the precise place where a signed/Fourier estimate can improve over
the positive fan count.  A positive count that forgets \(a,U_0,V_0,U_1,V_1\)
cannot exploit (10).

## 7. What this does and does not prove

**PROVED.**
1. The original quotient \(t/p\) is the exact symplectic area of C04's two
   canonical lift representatives.
2. A C01 covariance atom matches two such areas with opposite sign.
3. The all-\(t\) fan-load is therefore a determinant-energy problem on a
   constant-fibre canonical physical code.

**NOT PROVED.**
- A determinant fibre is sublinear.
- The lift-area energy is automatically small.
- B01 phase/lift spread alone supplies cancellation.

Indeed one fixed vector \(L_0\) may lie on many integer vectors \(L_1\)
with the same determinant unless the physical cubic provenance is retained.

## 8. Successor

The next high-value target is a **row-weighted symplectic large sieve** on
the actual canonical lift code:

> on the residual \(GH<n^{1+o(1)}\) box, bound the matched-area second
> moment obtained by expanding \(\sum_V D_{G,H}(V)^2\), while keeping
> either the B01 phase \(a-a^{-1}\) or the exact first lift \(U_0\) as a
> Fourier/Hilbert coordinate.

A fixed-power failure should force a large family of two distinct
canonical lift segments with repeated endpoint pair and repeated area
relations; that is exactly a genuine C04 \(C_4\) / theta configuration,
now with the determinant identity (10) available as an additional
bounded-degree invariant.
