# Integrator — row-normalized weighted cycle extraction

**Status: PROVED weighted physical-cycle transfer. Scalar eighth remains OPEN.**

This checkpoint repairs the exact weakness identified by the graph-gap/B09 theorem: the existing A05 cycle extraction was usually invoked after choosing one unweighted record from each active row, while the scalar source carries the reciprocal-row mass
\[
A_t=\sum_g \frac{C_g(t)}{N_g}.
\]
The reciprocal weights can in fact be retained through the cycle extraction, up to \(M^{o(1)}\).

The conclusion is a weighted bounded-cycle theorem on one exact nonzero level \(t\).

## 1. Physical exact-level records and their native weights

Fix one good first prime and one exact nonzero level \(t\).  In original score row \(g\), let
\[
\mathcal R_g
\]
be the physical chord row, \(N_g=|\mathcal R_g|\), and let
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:D(c)-D(c')=t\}
\]
after the usual paid repeated-endpoint / singular deletions.

Give every retained ordered four-root record the native row weight
\[
\boxed{w(R)=N_g^{-1}.}
\tag{1}
\]
Then the total exact-level physical weight is exactly
\[
\boxed{
W_t=\sum_R w(R)=\sum_g\frac{C_g(t)}{N_g}=A_t.
}
\tag{2}
\]

If the global scalar normalization is desired, the corresponding decorated-record mass is
\[
b(R)=\frac{w(R)}{n^2}.
\tag{3}
\]

## 2. Slot colouring and simple-edge reduction preserve weight

Colour the four physical root roles.  One of the finitely many role-colour cells retains a fixed fraction of \(W_t\).  Build the usual A05 bipartite graph on the two chosen graph-root roles; the complementary two roots form the physical edge label.

For a fixed graph edge \((x,y)\), the exact level fixes the complementary cubic difference.  The nonzero binary-cubic divisor theorem therefore gives only
\[
M^{o(1)}
\]
possible complementary physical labels.

Moreover the graph endpoints determine the original score row \(g\), hence all parallel records above this graph edge have the same weight \(N_g^{-1}\).  Choosing one representative label on every graph edge therefore retains
\[
M^{-o(1)}
\]
of the total weight.

Thus we obtain a simple physical graph \(G\) with
\[
\boxed{
\sum_{e\in E(G)} w_e
\ge M^{-o(1)}A_t,
\qquad
w_e=N_{g(e)}^{-1}\le1.
}
\tag{4}
\]

## 3. Arithmetic conflict thinning can be done weight-preservingly

The A05/A07 forbidden relations include repeated complementary roots and the finite arithmetic palette used to obtain clean/rainbow cycles.

Their local conflict multiplicity is \(M^{o(1)}\).  Instead of taking an arbitrary greedy independent set, properly colour the conflict graph with \(M^{o(1)}\) colours and retain the colour class of largest **total edge weight**.  This preserves \(M^{-o(1)}\) of (4).

The original row colour may also be included in the forbidden edge relation.  At a fixed graph vertex \(x\) and fixed row \(g\), the other graph endpoint \(y\) satisfies one fixed cubic equation
\[
P(y)=P(x)-g
\]
(up to the chosen orientation), so there are only \(O_P(1)\) possibilities.  Hence row-rainbow thinning still has bounded/subpower local parameter.

After all finite palette refinements we may therefore assume
\[
\boxed{
W:=\sum_{e\in E(G)}w_e
\ge M^{-o(1)}A_t
}
\tag{5}
\]
and the graph already satisfies the physical forbidden-relation hypotheses used by the quantitative disjoint-cycle theorem.

## 4. Dyadicize the reciprocal row weight

Since \(1\le N_g\le O(n^2)\), there are only \(O(\log n)\) dyadic values of \(N_g\).

Choose a dyadic class on which
\[
w\le w_e<2w
\tag{6}
\]
and whose total weight \(W_0\) satisfies
\[
\boxed{
W_0\ge n^{-o(1)}W.
}
\tag{7}
\]

Let \(m\) be its number of simple physical edges.  From (6),
\[
\boxed{
m\ge \frac{W_0}{2w}.
}
\tag{8}
\]

In particular, if
\[
A_t\ge n^{1+\delta-o(1)}
\tag{9}
\]
for fixed \(\delta>0\), then \(w\le1\) and
\[
m\ge n^{1+\delta-o(1)}.
\tag{10}
\]

Choose a fixed integer \(k\) with \(1/k<\delta\), with slack for the subpower losses.

## 5. Quantitative Janzer extraction

Apply the already verified quantitative disjoint-cycle transfer to the simple conflict-clean graph in the dyadic class.

The minimum-degree splitting / clone-graph argument and Janzer's bad-walk estimate give
\[
\boxed{
\#\mathcal C_{2k}
\ge
n^{-o(1)}
\left(\frac mn\right)^{2k},
}
\tag{11}
\]
where every \(C\in\mathcal C_{2k}\) is a genuine simple physical \(2k\)-cycle, all complementary label roots are mutually distinct, and any included finite palette (in particular row colour) is rainbow.

Different cycles need not be vertex-disjoint.  No such strengthening is needed for the weighted estimate.

## 6. The reciprocal weights cancel the graph-density denominator

Every cycle in the selected dyadic class has
\[
\prod_{e\in C}w_e\ge w^{2k}.
\]
Therefore (11) and (8) give
\[
\begin{aligned}
\sum_{C\in\mathcal C_{2k}}\prod_{e\in C}w_e
&\ge
w^{2k}\#\mathcal C_{2k}\\
&\ge
n^{-o(1)}
w^{2k}\left(\frac{m}{n}\right)^{2k}\\
&\ge
n^{-o(1)}
\left(\frac{W_0}{n}\right)^{2k}.
\end{aligned}
\]
Using (5)--(7),
\[
\boxed{
\sum_{C\in\mathcal C_{2k}}
\prod_{e\in C}\frac1{N_{g(e)}}
\ge
M^{-o(1)}
\left(\frac{A_t}{n}\right)^{2k}.
}
\tag{12}
\]

This is the desired weighted version of the A05 cycle source.  The dyadic edge weight has disappeared from the final exponent.

With the full decorated-record normalization \(b(e)=1/(n^2N_{g(e)})\),
\[
\boxed{
\sum_{C\in\mathcal C_{2k}}\prod_{e\in C}b(e)
\ge
M^{-o(1)}n^{-4k}
\left(\frac{A_t}{n}\right)^{2k}.
}
\tag{13}
\]

## 7. Compatibility with graph-gap / paired-B09 placement

Every cycle counted in (12) is a genuine closed physical graph word.  Hence it carries the exact graph-gap identity
\[
\sum_{e\in C}\varepsilon_e r_e=0.
\]
The normalized graph-gap Fourier projector is therefore legal **before** cycle contraction.

The two-transition Hilbert placement theorem also allows the opposite literal B09 phase, exact carry, original lifts and all remaining physical labels to stay in the coefficient Hilbert axis as diagonal unitaries.  In particular, the local squared-energy estimate
\[
\frac{5M^{o(1)}}p
\]
may be applied on these cycles without replacing the native \(N_g^{-1}\) weights by unweighted edge counts.

Thus the previous provenance objection
\[
\text{“A05 produces cycles only after forgetting }1/N_g\text{”}
\]
is removed.

## 8. What is and is not closed

Equation (12) is a weighted **cycle-moment lower**, not yet a direct upper for the original scalar covariance.  One still has to contract the graph-gap/B09 square function against this cycle source in the correct moment order, or derive from a hypothetical scalar excess the precise weighted \(2k\)-cycle quantity required by that contraction.

So this checkpoint closes the **weighted extraction/provenance** part of the signed P0, but not the final scalar comparison.

The remaining signed question is now narrower:

\[
\boxed{
\text{compose the row-normalized weighted cycle moment (12) with the genuine }p^{-1}
\text{ graph-gap/B09 square function before positive collapse.}
}
\]

No outer-anchor squaring, no replacement by row counts, and no second character are needed.

**Main scalar eighth remains OPEN.**
