# C03 checkpoint 03 — all-level reverse load factorizes into two rooted reciprocal-row loads

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact all-\(t\) load reduction. This sharpens the C01 cross-level successor but does not close it.

C01 has now proved that the reverse fibre is \(M^{o(1)}\) when the alternate inner endpoint and the exact level \(t\) are both fixed. The remaining question is the aggregation over all exact levels incident to the same inner endpoint. This checkpoint shows that the apparent \(n^{2+o(1)}\) menu of exact levels is not the right primitive obstruction: after summing the complementary roots first, the complete all-\(t\) weighted load factorizes into two rooted reciprocal-row loads.

## 1. Alternate variables

Use B09 checkpoint 11:
\[
\widehat U_0=(x,y'),\qquad \widehat V_0=(y,x'),
\]
\[
\widehat U_1=(u',v),\qquad \widehat V_1=(v',u).
\]

Fix the alternate inner endpoint
\[
V=(\widehat V_0,\widehat V_1)=((y,x'),(v',u)).
\]

The two exact levels satisfy
\[
T(\widehat U_0)-T(\widehat V_0)=t,
\qquad
T(\widehat U_1)-T(\widehat V_1)=-t.
\]
Adding gives the exact integer equation
\[
\boxed{
P(y')+P(u')
=
P(y)+P(x')+P(v')+P(u)-P(x)-P(v).
}
\tag{1}
\]

Thus after \(V,x,v\) are fixed, the remaining two outer roots \(y',u'\) lie in one positive cubic two-sum fibre.

## 2. Positive cubic two-sum completion

Let
\[
\nu(m)=\#\{(a,b)\in A^2:P(a)+P(b)=m\}.
\]
B09 checkpoint 8 proves uniformly
\[
\|\nu\|_\infty\le M^{o(1)}
\tag{2}
\]
on the physical positive interval, including the exceptional depressed level.

Therefore, for every fixed \(V,x,v\), equation (1) admits at most
\[
M^{o(1)}
\tag{3}
\]
ordered completions \((y',u')\).

Every B09 phase restriction, A02 code value, exact lift, endpoint-disjointness condition and orientation restriction can only thin this completion set.

## 3. Rooted reciprocal-row loads

Return to the original A01 chord rows. For the first original chord
\[
c=(x,y)
\]
write
\[
g=g(x,y),\qquad N_g=|\mathcal R_g|.
\]
For the second original chord
\[
d=(u,v)
\]
write
\[
h=h(u,v),\qquad N_h=|\mathcal R_h|.
\]

Define the oriented rooted reciprocal loads
\[
F^-(y)
=
\sum_{\substack{x:(x,y)\in\mathcal C_p}}
\frac1{N_{g(x,y)}},
\qquad
F^+(u)
=
\sum_{\substack{v:(u,v)\in\mathcal C_p}}
\frac1{N_{h(u,v)}}.
\tag{4}
\]

Let the all-level reverse load of \(V\) be
\[
D(V)
=
\sum_{t}\;
\sum_{\widehat{\mathbf U}:\widehat{\mathbf U}\leftrightarrow V\text{ at }t}
\frac{\mathbf1_{\rm live}(\widehat{\mathbf U},V,t)}
{N_gN_h}.
\tag{5}
\]

Using (3) before summing the row weights,
\[
\begin{aligned}
D(V)
&\le
M^{o(1)}
\sum_x\sum_v
\frac1{N_{g(x,y)}N_{h(u,v)}}\\
&=
\boxed{
M^{o(1)}F^-(y)F^+(u).
}
\end{aligned}
\tag{6}
\]

This is the exact factorization promised above. Notice that \(x'\) and \(v'\) affect the target value in the two-sum equation (1) but not the upper bound, because (2) is uniform in that target.

## 4. Dyadic row form

Restrict to
\[
N_g\asymp G,\qquad N_h\asymp H.
\]
Put
\[
r_G^-(y)
=
\#\{x:(x,y)\in\mathcal C_p,\ N_{g(x,y)}\asymp G\},
\]
\[
r_H^+(u)
=
\#\{v:(u,v)\in\mathcal C_p,\ N_{h(u,v)}\asymp H\}.
\]

Then
\[
F_G^-(y)\asymp \frac{r_G^-(y)}G,
\qquad
F_H^+(u)\asymp \frac{r_H^+(u)}H,
\]
and hence
\[
\boxed{
D_{G,H}(V)
\ll
M^{o(1)}
\frac{r_G^-(y)\,r_H^+(u)}{GH}.
}
\tag{7}
\]

This is strictly sharper than the crude statement that \(t\) has \(n^{2+o(1)}\) possible values. The cross-\(t\) loss is exactly a product of two rooted row loads.

## 5. Exact first-moment identities

Because the row classes partition the chord family,
\[
\sum_y r_G^-(y)
=
\sum_{g:N_g\asymp G}N_g,
\tag{8}
\]
and similarly
\[
\sum_u r_H^+(u)
=
\sum_{h:N_h\asymp H}N_h.
\tag{9}
\]

Equivalently,
\[
\sum_y F_G^-(y)
\asymp
\#\{g:N_g\asymp G\},
\qquad
\sum_u F_H^+(u)
\asymp
\#\{h:N_h\asymp H\}.
\tag{10}
\]

Thus the reciprocal normalization cancels the size of each row in first moment, but it does **not** force a pointwise rooted load to be subpower.

The purely row-theoretic pointwise bound is only
\[
r_G^-(y)\le n,\qquad r_H^+(u)\le n,
\]
so
\[
\boxed{
D_{G,H}(V)
\ll
M^{o(1)}\frac{n^2}{GH}.
}
\tag{11}
\]

For medium/small rows this can still be polynomially larger than \(1\).

## 6. Why row normalization alone cannot prove the C01 Schur target

The C01 sufficient Schur criterion asks for
\[
D(V)\le M^{o(1)}
\tag{12}
\]
or an averaged/operator substitute of the same strength.

Equation (7) shows exactly what would be needed pointwise:
\[
r_G^-(y)r_H^+(u)
\ll
M^{o(1)}GH.
\tag{13}
\]

Nothing in the facts
- rows partition the chords;
- every row has size \(G\) or \(H\);
- reciprocal weights are \(1/G,1/H\);
- fixed-\(t\) reverse fibres are subpower,

implies (13).

A regular incidence model already shows the gap: if a fixed root is incident once to each of \(n\) different rows of size \(G\), then
\[
F_G(y)=n/G.
\]
Two such rooted sides give the normalization-compatible scale
\[
D_{G,H}(V)\asymp n^2/(GH)
\]
before any additional arithmetic restriction. No phase-slice or bounded-fibre bookkeeping can remove this factor.

This is a normalization obstruction statement, not a claim that the regular model is realized by the cubic physical set.

## 7. Relation to A05 shared-root payment

A05 proves a target-scale estimate for pairs of the **original four-root covariance records** that actually share a physical root. It also yields the basic rooted identity
\[
\sum_{g,t}\frac{D_{g,t}(x)}{N_g}\ll n.
\]

Equation (6) is different: it is the reverse load created after the eight-root atom is reindexed by the alternate inner endpoint. Multiple outer completions of one fixed \(V\) share the inner roots **as representations of the realigned operator**, but this is not automatically the same positive sector already removed from the original covariance. Using A05 here requires an explicit operator/codegree transfer; it cannot be invoked merely from the word “shared”.

This is exactly consistent with C01's later tensor-realignment/four-cycle obstruction.

## 8. Interface to C04

C04 checkpoint 01 proves that at one fixed nonzero \(t\), B03 full-label divisor thinness forces every fixed-power projected-codegree excess into genuine two-label \(C_4\) mass. Checkpoint 02 proves two nonparallel full labels have at most four common physical records.

Those results address the correct next layer **after \(t\) is fixed**. Equation (7) shows the missing cross-\(t\) interface that C04 still needs:

> either canonically/with bounded charge assign the all-level rooted incidences in \(r_G^-(y)\), \(r_H^+(u)\) to B03 full labels, or prove an averaged square-function estimate across exact \(t\) before the rooted loads are multiplied.

Without that transfer, fixed-\(t\) \(K_{2,5}\)-type rigidity does not bound the all-\(t\) reverse Schur load.

## 9. C03 decision

**PROVED**
1. fixed \(V,x,v\) has only \(M^{o(1)}\) complementary \((y',u')\) completions;
2. all exact levels aggregate to the factorized bound (6);
3. on a \((G,H)\) dyadic block the exact missing pointwise factor is (7);
4. reciprocal row normalization alone leaves a possible \(n^2/(GH)\) load.

**OPEN**
- convert the rooted row loads into a bounded/averaged B03 full-label load;
- or obtain signed/orthogonal cancellation across exact \(t\);
- or prove a direct weighted four-cycle bound for the realigned operator.

**NEXT**
Use the exact B03 direction equations to ask whether one fixed rooted chord \((x,y)\), after the first-prime and A02 labels are retained, admits only \(M^{o(1)}\) canonical full labels across the live exact-\(t\) family. If yes, feed (7) into C04's two-label rigidity. If not, quantify the direction menu and hand the excess to B01 phase/lift spread.