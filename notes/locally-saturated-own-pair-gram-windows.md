# Degree-saturated real prime windows for the actual own-pair Gram

The [actual two-state Gram](actual-own-pair-state-gram-across-square-primes.md)
can retain substantially shorter genuine prime windows and larger
fixed tags **simultaneously** without another zero-block loss.
This refines the same two-real-state extraction, not a matching
of two full scalar hexagons. The improvement is to saturate the
local two-sided source degrees before taking an interval of prime
labels, and then to use its actual length in the number of labels.

Keep that note's actual source of size
\(\mathcal H_0\ge n^{3+\varepsilon-o(1)}\),
\(Q=n^{1/2+\beta}\), light cap \(\mu\ll M^\eta n/Q\) and
contact bank cap \(W\ll M^\eta n^2/Q\).
Allow the same completed deterministic tag of cardinality
\(J\le n^\jmath\), with no replicated fake tags on a completed
edge. With any fixed small \(\lambda>0\), the same two actual
own pairs occur in genuine original witnesses at a second
distinct \(q\) satisfying
\[
                 |s-q|\ll 1+Q/n^\lambda
\]
under the strict inequalities
\[
 \boxed{\qquad \jmath<\varepsilon,\qquad
    \lambda+\jmath<\varepsilon+2\beta,\qquad
    \lambda<1/2+\beta .\qquad}                     \tag{1}
\]
All bounds take strict margins over the subpower losses.
In particular, at the old window width there is
no \(2\lambda\) loss in the available tag budget.
The q witness mates are genuine as before, not freely
chosen at a prescribed score.

## 1. Saturate both roles before selecting prime labels

Make a bipartite multigraph with distinct role copies of the
actual tagged vertices \((s,X),(s,Y)\). The edges, including their
multiplicity, are exactly the genuine original source witnesses.
An edge never joins different prime labels. Degrees on
either side are at most \(M^\eta\mu^2\):
choose two actual native mates then complete the last nonzero
binary score. All role sets are finite and have polynomial size.

First choose a dyadic degree bin \([D_i,2D_i)\) in each role
by counting the actual edges between the two chosen bins.
One pair retains \(H_1\gg\mathcal H_0/(\log M)^2\) edges.
The number of available vertices of role \(i\) in its original
bin, over all prime labels, is at most \(\mathcal H_0/D_i\).
Now iteratively peel vertices of role \(i\) whose *current*
degree is less than
\[
                       H_1D_i/(4\mathcal H_0).
\]
Each role accounts for at most \(H_1/4\) deleted edges throughout
the peeling process, since each removed vertex was in that
original bin and is charged only once. Thus at least \(H_1/2\)
edges remain. On every surviving prime, in either role separately,
all positive degrees of its surviving vertices are now between
\(D_i/(\log M)^{O(1)}\) and \(2D_i\).
This is not an assertion that restricting arbitrarily to the
intersection of two old degree bins preserves each degree.

Dyadicize the **sizes of both resulting vertex pools** over
the surviving primes, keeping a logarithmic fraction of the
remaining edges on a pair of population bins. This removes
whole prime labels, so the peeled degree lower bounds are
unaffected. Divide the native band into \(O(n^\lambda)\)
intervals of width \(O(1+Q/n^\lambda)\) and take an interval
holding a maximal share of the still surviving source edges.
Call their count \(H\), the number of retained native labels \(R\),
and the two pool sizes on any retained label \(\asymp N_i\).
At this point
\[
 H\ge \mathcal H_0 n^{-\lambda-o(1)},\qquad
 R\ll Q n^{-\lambda},\qquad
 H=n^{o(1)} R N_i D_i\quad (i=+, -),                 \tag{2}
\]
where the last notation means comparison up to factors
\(n^{\pm o(1)}\), or up to arbitrarily small fixed power
losses if the original light caps have those losses.
The second estimate is simply the number of *integers*
in the interval, using \(\lambda<\log_n Q\);
no short-prime distribution estimate is used.

## 2. True secondary-label overlap and diagonals

Take \(t(X)\) to count membership in the union of the two
peeled tagged pools, restricted only to the selected interval.
The state universe over all roles has size \(O(n^2 J)\).
Set \(L_i\) to a sufficiently small absolute multiple of
\(H/(n^2J D_i)\), rounded down. A source edge using a state
with \(t<L_i\) can be charged once on that role, with cost at
most \(O(n^2J L_i D_i)\); the old upper degree is \(2D_i\).
Hence a fixed fraction of the **peeled** source survives
and \(L_i\ge n^{\varepsilon+2\beta-\lambda-\jmath-o(1)}\)
by (2) and \(D_i\le M^\eta\mu^2\). In particular
\(L_i\) is a growing power of \(n\).

Use precisely the real Gram and its weights from the
[original state proof](actual-own-pair-state-gram-across-square-primes.md#3-weighted-source-saturation-from-actual-degrees):
normalize all secondary membership vectors by \(t(X)^{-1/2}\)
and balance the two roles with weights \(\gamma,\gamma^{-1}\),
\(\gamma^2=\sqrt{N_-/N_+}\). Normalized membership bounds the
sum of their squared Euclidean norms at each native label
by \(O(\sqrt{N_+N_-})\). Gram Cauchy over the secondary
labels gives a positive total at least
\[
 \frac{H\sqrt{L_+L_-}}{O(R)}
   \gg n^{-o(1)} \frac{H\sqrt{N_+N_-}}{n^2 J}.      \tag{3}
\]
Here (2) compares \(R\sqrt{D_+D_-}\) to
\(H/\sqrt{N_+N_-}\); no discarded initial source's mass appears
in that ratio. All coefficients use actual completions, and the
old kernel need not be supported only on peeled edges.

The equal-target-root block loss is
\(O(M^\eta R\mu\sqrt{N_+N_-})\), since deterministic completed
tags do not multiply the row bound. The ratio of (3) to
this loss is at least \(n^{\varepsilon-\jmath-o(1)}\), because
\(H/R\gg \mathcal H_0/Q\) up to subpower factors.
For the all-other endpoint repetitions the old upper
is \(O(M^\eta R W\mu\sqrt{N_{\max}/N_{\min}})\).
Using \(N_{\min}\gg M^{-\eta}H/(R\mu^2)\), the comparison
ratio is at least
\[
 n^{-o(1)}\frac{H^2}{n^2J R^2 W\mu^3}
       \ge n^{2\beta+2\varepsilon-\jmath-o(1)}.
\]
Both are power-small deletions under (1). The previously
supplied genuine real pair incidence and the selected completed
tag therefore survive. There is no generic signed disjointness
or stronger synchronized exact scalar conclusion here.

## 3. True whole ordinary defect menus

One can also keep the extracted hexagon outside a supplied
finite symmetric menu \(\mathscr D_{s,p}\) of at most \(J_H\) true
ordinary defects, allowed to vary by its named native/own labels.
At each fixed state \(X=(p;x,u;\chi)\), expose its actual completing
root \(c\) in its native \(s^2\) cell (at most \(\mu\) choices).
If the actual total ordinary defect lies in \(\mathscr D_{s,p}\),
then each value determines \(y-v+d\) in the other state
\(Y=(p;y,v;\psi)\) and its actual completion \(d\).
The exact scalar equality already fixes
\(f(y)-f(v)+f(d)\). For the depressed cubic and this prescribed
ordinary sum it also fixes the sum of the three signed cubes
of \((y,-v,d)\). The signed triple identity then fixes the product
\((y-v)(d-v)(y+d)\). It is nonzero because the first two factors
are true nonzero own/native gaps by definition, and the third
is nonzero on the common sign piece. Factoring it fixes the
three signed roots up to a divisor-size menu. Their completion
\(d\) determines \(Y\)'s advertised tag, not an extra free
tag factor. Thus the whole marked block has row sums
\(O(M^\eta J_H\mu)\), and by symmetry that same bound in
operator norm. For a nonsymmetric menu, take its union with its
negative instead, changing this bound by at most a factor two.

Hence the positive outputs can avoid these actual defect values
as well, provided \(\jmath+\log_n J_H<\varepsilon\) with fixed
margin. In particular the ordinary defect may be required
nonzero, without counting all ordinary-zero hexagons in
the entire bank. The proof deletes a supplied short menu;
the selected actual ordinary defect is not bounded or fixed
in advance.

## 4. Simultaneous congruence and real proximity of actual mates

The argument only uses a balanced deterministic partition of the
native prime band before selecting the maximal-mass class. For
example, with one fixed integer modulus \(B\asymp n^\zeta\), refine
each real interval of §1 by residue class modulo \(B\). There are
\(O(n^\lambda B)\) classes of capacity \(O(1+Q/(n^\lambda B))\).
If \(\lambda+\zeta<1/2+\beta\), the selected \(H/R\) is still at
least \(\mathcal H_0/Q\) up to subpower factors. The same proof
forces actual \(s,q\) in one interval and one residue class, with
(1)'s membership condition replaced by
\(\lambda+\zeta+\jmath<\varepsilon+2\beta\); the zero-block and
repetition ratios are unchanged.

For a tagged completion \(c_r\) of the same real root \(u\)
at either \(r=s\) or \(q\), the actual normalized length is
\(a_r=(c_r-u)/r^2\), a nonzero integer of size \(O(M/Q^2)\).
Tagging \(a_r\bmod B\) forces \(c_q\equiv c_s\pmod B\)
when the two prime labels are themselves congruent modulo \(B\).
Independently tag the location of \(a_r\) in a deterministic
partition of its true size range into \(O(n^\nu)\) intervals
of length \(O(1+M/(Q^2n^\nu))\). If
\(\nu<\log_n(M/Q^2)\), the resulting actual mates for each
retained state obey
\[
                  |c_q-c_s|\ll M(n^{-\nu}+n^{-\lambda}).
\]
Indeed \(c_q-c_s=q^2(a_q-a_s)+(q^2-s^2)a_s\).
The estimate holds on **both** genuine tagged states; adding
\(c_r\bmod p\) retains the common real remaining own row in
the [original Gram](actual-own-pair-state-gram-across-square-primes.md#5-actual-completed-pair-tags-including-the-same-third-own-p-row).
These fixed tags can be combined at cardinality
\(O(P B n^\nu)\), as long as all budgets above still hold.
A congruence of normalized lengths may not be replaced by their
equality, and the retained genuine q-mates need not make an
exact second scalar hexagon.

[Exact finite regression](../experiments/locally_saturated_own_pair_gram_checks.py)
checks the tagged Gram and symmetric defect filter on a genuine
nonzero-defect cubic hexagon, and the degree peeling on a finite
bipartite multigraph. The asymptotic result is the counting proof.
