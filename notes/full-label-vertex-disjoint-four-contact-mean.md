# Vertex-disjoint pairs in the fully labelled four-contact mean

This sharpens the Cauchy consequence of
[two independently marked crossed primes](independent-cross-prime-four-contact-inverse.md#6-lock-both-crossed-primes-without-losing-all-integer-information).
With the common own modulus **small** and both independent
crossed moduli larger, no one-root star can account for the
fully labelled square mean. The argument uses genuine exact
six-root equations after cancellation, not a modular moment.
It applies even if both crossed primes are open.

Write \(P=n^a,Q=n^b,S=n^c\) as in the cited note, with
\[
 a<\delta,\qquad a+b+c>1
\]
and all its other strict margins. A valid example for
\(0<\delta<1/4\) is
\[
 a=\delta/4,\qquad b=c=1/2-\delta/16
\]
(use disjoint prime intervals if needed). At the critical
density \(n\asymp\sqrt M\) and \(T=T_8\ge n^{5+\delta}\), the
true fully labelled lower
\[
 \sum_{p,q,s,d\ne0} K_{p,q,s}(d)^2
      \gg_\delta T/(P^2QS(\log n)^{O(1)})
 \tag{1}
\]
has this same order on pairs of vertex-disjoint blocks with
unequal actual resultants. In fact at some fixed exact
\((p,q,s,d)\) there are
\[
 n^{\,\min(1+\delta-a-b-c,\ \delta-a)-o(1)}
 \tag{2}
\]
mutually vertex-disjoint blocks with distinct resultants.
For the example exponents this is \(n^{3\delta/4-o(1)}\).
The \(o(1)\) notation means the corresponding assertion with
any fixed positive exponent loss, uniform for sufficiently
large \(M\). A closure flag (which of \(q,s\) divides \(d\))
can be preserved whenever it supplies a positive fraction
of the input mixed lower.

## 1. Common roles and the existing repeated-pair cut

One block is \((x,y';y,x')\), with
\[
 d=x^3+y'^3-y^3-x'^3,\quad
 p\mid x-y,\ y'-x',\quad q\mid x-x',\quad s\mid y'-y.
 \tag{3}
\]
The four actual roots are distinct and lie in the common
light retained set \(Z_{p,q,s}\) from the cited inverse.
For each fixed exact label \((p,q,s,d)\), independently color
the actual roots into the four roles, then choose one coloring
that preserves at least \(4^{-4}\) of the blocks: each actual
four-distinct block has that probability. This is a pointwise
first-power bound, so all these colorings together preserve
at least \(4^{-8}\) of (1). There is no need to choose a single
coloring for different values of \(d\). A shared actual root of
two surviving blocks is now in the same role.

At a prescribed exact level and label, fixing two distinct
actual roots leaves an exact two-cube nonzero difference
or positive same-sign sum. Either has \(M^{o(1)}\)
representations by integer factorization; in the difference
case zero would make the final two roots repeat. Thus the
whole sector sharing two or more vertices has bound
\(M^{o(1)} n^4/P\), by the raw first-block total of the cited
note. The same bound removes equal actual resultants by the
existing exact fixed-resultant fibre result. These costs are
\(o((1))\) by \(1+\delta-a-b-c>0\).

Throughout the remaining upper we may assume that exactly one
root is shared, hence the other six actual roots are distinct.
Write \(B_k\le n^{1+o(1)}/\operatorname{scale}(k)\) for the genuine
caps at the relevant single and pair-product classes, as in
the cited inverse.

## 2. A shared endpoint on the \(q\)-crossed edge

Suppose \(x=\bar x\) is shared by two blocks as in (3).
(The cases of the other endpoint of that edge are symmetric.)
The remaining six actual roots satisfy
\[
       (y'^3-y^3)-(\bar y'^3-\bar y^3)
                          -(x'^3-\bar x'^3)=0.       \tag{4}
\]
The first two differences are genuine nonzero \(s\)-strides.
In particular (4) forces \(x'^3=\bar x'^3\bmod s\); hence
\(x'\equiv\bar x'\bmod s\), since the prime \(s\) is inert
and cubing is bijective. This is also a genuine nonzero
stride by six-distinctness. Thus (4) is three actual marked
\(s\)-strides in an exact signed equation.

The total count of these configurations over \(s\) is
\[
                 \ll M^{o(1)} n^4/S.                 \tag{5}
\]
Here the independent retained sets must not be unioned and
then declared light. Instead, for each fixed \(s\), let
\(W_s(A)\) be the raw number of nonzero ordered \(s\)-strides
in the entire input. If \(W_s(A)>n^{2+\nu}/S\), delete
this prime label altogether from the dyadic family. The
actual nonzero difference divisor argument gives
\(\sum_s W_s(A)\ll_\delta n^2\); so at most
\(O_\delta(S n^{-\nu})\) labels are deleted, negligible relative
to \(S/\log n\). This is a deletion of labels before the
positive inverse, not deletion of high phases. We may do
the analogous deletion for \(q\). For a remaining \(s\),
choose the first two ordered \(s\)-strides in \(W_s(A)^2\)
ways. The third difference is then a prescribed nonzero
integer with \(M^{o(1)}\) binary cube lifts. Summing using
the bound on \(\max W_s(A)\) gives (5), taking \(\nu\) small
in all strict margins.

For each ordered six-root configuration from (5), its
actual nonzero gaps determine only divisor-many possibilities
for the other labels:
\[
                         p\mid y-\bar y,\qquad
                         q\mid x'-\bar x'.
\]
These use the original shared root only as an argument for
the congruences; both known differences are genuinely
nonzero. For given \(p,q,s\), the omitted actual \(x\) must
lie in the one prescribed \(pq\)-cell
\(x\equiv y\bmod p,\ x\equiv x'\bmod q\) of \(Z_{p,q,s}\).
Thus at most \(B_{pq}\) choices are possible. Its choice
already determines the actual level \(d\), with no sum
over independent levels. Consequently the complete count
of pairs sharing this particular role is
\[
             \ll M^{o(1)} \frac{n^4}{S}\,\frac{n}{PQ}
                  =M^{o(1)}\frac{n^5}{PQS}.          \tag{6}
\]
If the shared endpoint is \(x'\), cancel it and use the
\(s\)-matched difference of the two remaining top endpoints
\(x,\bar x\), then attach \(x'\) in its \(pq\)-cell.
The same bound results.

## 3. A shared endpoint on the \(s\)-crossed edge

For \(y=\bar y\), cancellation yields the two actual
\(q\)-strides \(x^3-x'^3,\bar x^3-\bar x'^3\) and the
difference \(y'^3-\bar y'^3\). The latter forces
\(y'\equiv\bar y'\bmod q\) by inertness and is a genuine
nonzero stride. Choosing two \(q\)-strides and then completing
the third difference as above gives
\(M^{o(1)}n^4/Q\) ordered six-root configurations over \(q\).
The remaining labels use
\(p\mid x-\bar x,\ s\mid y'-\bar y'\), both actual nonzero
gaps. Attach the omitted \(y\) in its prescribed \(ps\)-cell,
with at most \(B_{ps}\) choices. The resulting bound is again
(6). Cancel \(y'\) instead to get the identical estimate for
its role.

It follows that the sum of all off-diagonal one-root
overlaps is \(M^{o(1)}n^5/(PQS)\). Its ratio to (1) is at most
\[
               M^{o(1)} P n^5/T\le n^{a-\delta+o(1)}.
\]
That is why the own axis is chosen small, rather than making
the two crossed axes small. This upper uses no assumption on
whether \(q\) or \(s\) divides the original \(d\). For an
integral cubic other than a pure cube the same proof works
whenever its score map is bijective at both crossed primes,
with the appropriate binary divisor bounds on its monotone
tail; no unrestricted varying-cubic prime supply is asserted.

## 4. A power-size simultaneous matching at one exact label

Let \(\gamma=1+\delta-a-b-c\) and \(\theta=\delta-a\).
The first-block raw total is \(M^{o(1)} n^4/P\). Discard
fibres with fewer than \(n^{\gamma-\xi}\) blocks; their
complete square sum is \(o((1))\) for any fixed \(\xi>0\)
after shrinking divisor and lightness losses.
For a fibre with \(k\) blocks let \(e\) count ordered
conflicts, i.e. distinct pairs sharing any actual root or
with equal actual resultants. The global conflict total is
\(o((1))\) with a power: from (6) and Section 1 it is at most
the lower scale times \(n^{-\min(\theta,\gamma)+o(1)}\).
Discard fibres with
\(e>n^{-\min(\theta,\gamma)+\xi} k^2\);
their full square mass is again \(o((1))\).
In a remaining fibre the ordinary conflict-graph
independent-set estimate gives at least \(k^2/(k+e)\)
mutually nonconflicting blocks. This has the exponent in
(2), with a fixed arbitrarily small loss. All bounds count
the same exact label and integer score. This does not show
that such vertex-disjoint blocks account for the entire
unweighted eighth moment.

For the optional outer \(m\)-stride inverse, also lock \(m\).
Every actual nonzero \(d\) supplies only divisor-many labels
\(m\mid d\), so the same upper (6) survives up to subpower
loss. Replace the lower by \(T/(P^2QS L^2)\),
where \(L=n^\kappa\) is the outer-modulus scale, and replace
\(\gamma,\theta\) by \(\gamma-2\kappa,\theta-2\kappa\).
Both must remain positive, besides the starting assumptions
of that inverse. No new actual \(m\)-contact on an inner
length is claimed.
