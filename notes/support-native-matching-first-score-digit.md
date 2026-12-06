# Every first score digit can be prescribed on a real diffuse CRT matching

This is a critical-height limitation for the [genuine binary matching-class route](support-native-matching-pair-quotient-energy.md), strengthening its raw-only CRT fixture. It is not a high-energy counterexample: even prescribing a second common score congruence does not provide a large **exact** fourth energy. A further digit changes the arithmetic degrees of freedom, but no third-digit supplier for actual excess is asserted.

Fix \(0<\gamma<1/3\), pure cubes, and growing squarefree products \(D=n^{1+\gamma+o(1)}\) from the genuine \(q\equiv11\bmod12\) bank; \(n\) can be set by \(n=2\lfloor D^{1/(1+\gamma)}\rfloor\). Let \(N=\lfloor n^2/D\rfloor=n^{1-\gamma+o(1)}\). Start with the same per-factor unit-score involution matchings \(x_0^3+y_0^3=1\bmod q\) (one orientation per involution orbit, excluding zero and fixed points), with the same optional local affine raw/score interval screens as in the earlier fixture. Their CRT product provides \(D\exp(-O(k\log k))=D^{1-o(1)}\) pairwise-disjoint native matching edges, scores and raw coordinates globally \(D\)-isolated. Both coordinates are units at every factor. For each edge use the representative \(x_0,y_0\in[0,D)\).

**Claim.** For \(m=n/2\) of these true native pairs, for each independently prescribe any one \(k_0\bmod D\). There exist positive integer lifts \(x=x_0+DX,\ y=y_0+DY\), \(X,Y\in[N,2N]\), so that
\[
                      x^3+y^3\equiv 1+Dk_0\pmod{D^2}
\]
at *every* selected pair, with all actual raw and score isolation modulo \(D\). Moreover these lifts can be chosen so that any fixed-degree nonzero rational algebraic curve contains at most \(n^{1-c}\) of the actual matching edges, for some fixed \(c>0\). The height remains \(M\asymp n^2\). Thus even taking all \(k_0=0\), a genuinely over-root-height **common** score class modulo \(D^2\) does not force a short rational/low-degree carrier menu. The individual CRT scores are still actual cube sums.

## 1. Unconditional affine-lattice freedom for the first lift digit

Expansion in ordinary integers gives
\[
 \frac{x^3+y^3-1}{D}
        \equiv \frac{x_0^3+y_0^3-1}{D}
                    +3x_0^2 X +3y_0^2 Y \pmod D .
 \tag{1}
\]
The actual \(y_0\) is a unit, so the homogeneous lattice is
\[
              \Lambda_r=\{(X,Y)\in\mathbb Z^2:rX+Y=0\bmod D\},
              \qquad r=x_0^2/y_0^2\bmod D .
\]
Its index is \(D\). Each local ratio \(r\in\mathbb F_q^\times\) has at most two ordered native pairs: the quotient \(a=x_0/y_0\) has at most two square roots, and \(y_0^3(1+a^3)=1\) has at most one value since the cube map is bijective. Thus the full CRT ratio multiplicity is at most \(2^k=n^{o(1)}\).

Fix a small positive \(\epsilon\) with \(3\gamma+2\epsilon<1\), and put \(H=n^\epsilon D/N\). The number of residues \(r\bmod D\) with a nonzero homogeneous lattice vector \((v,w)\) of height \(\le H\) is \(O(H^2\tau(D))\). Indeed \(v=0\) cannot occur since \(H<D\); for \(v\ne0\) set \(g=(v,D)\), so \(g\mid w\) and there are at most \(g\) residue solutions for that pair. Summing over \(w\) costs \(O(H+g)\), and \(\sum_{0<|v|\le H}(v,D)\le 2H\tau(D)\) by summing divisors. In view of the ratio multiplicity, at most \(n^{4\gamma+2\epsilon+o(1)}\) of the native matching edges are bad. This is smaller by a fixed power than the available \(n^{1+\gamma-o(1)}\) native edges, so there are many more good ones than \(m\).

For a good ratio take a shortest nonzero vector of its lattice and a second basis vector reduced parallel to the first. The perpendicular length of the second is \(D/\|v\|\), and its parallel length is at most \(\|v\|/2\). As \(\|v\|\ll\sqrt D\) by the elementary planar lattice bound, both basis vectors have length \(\ll D/H \ll N n^{-\epsilon}\). Therefore *every* affine coset in (1) has a point near the real box center, by its fundamental parallelogram, and has an entire affine lattice grid of two side lengths \(\gg n^\epsilon\) inside the box. Taking the two side lengths comparable to \(N/\|v\|\) and \(N/\|w\|\), with a sufficiently small absolute factor, gives at least \(\gg N^2/D\) lift choices since \(\|v\|\|w\|\ll D\). This is uniform in the prescribed \(k_0\); no assumption of a random carry or a field replacement is used. Each selected pair has such a grid and lifts independently of the others. Positivity and the optional existing screens continue to hold.

Choose actual lifts uniformly from those grids. Any nonzero degree-\(\le d\) polynomial in the two raw coordinates remains a nonzero polynomial after the invertible affine basis change for each grid, so it vanishes with probability \(O_d(n^{-\epsilon})\). The exact evaluation-span argument applies even to curves chosen after all lifts: if a curve is rich, freeze a basis of at most \(\binom{d+2}{2}-1\) selected point evaluations, and choose one deterministic nonzero polynomial annihilating that span. All points of the original rich zero set lie on this candidate; independent other lift grids give the stated probability. Union over polynomially many possible basis-slot choices and more than \(n^{1-\epsilon/2}\) proposed remaining zero rows. This gives \(o(1)\) probability, by the binomial bound, so some actual lifts are diffuse in the required sense. Each such lift is a genuine exact matching-pair score (no symbolic residue substitution).

## 2. A small typical-third-digit receiver, without a claimed positive source

At a good ratio, after fixing \(k_0\), the total number of real lattice lift pairs in this whole box is \(O(N^2/D)\). Enclose the fundamental parallelograms of these points in a slightly enlarged box (diameter \(o(N)\) at each point); their areas are \(D\) and interiors are disjoint. Consequently a given native pair admits only \(O(N^2/D)=n^{1-3\gamma+o(1)}\) possible second normalized digits \(k_1\bmod D\) for
\[
                    x^3+y^3\equiv 1+Dk_0+D^2 k_1\bmod D^3 .
 \tag{2}
\]
There are only \(D\) complete native pairs of score \(1\bmod D\) even without the head/tail orientation screens, by the cube bijections on the product field. Hence for a **uniformly chosen single global** \(k_1\bmod D\), the mean number of good native pairs admitting a lift is \(O(N^2/D)\). The bad ratios contribute at most \(n^{4\gamma+2\epsilon+o(1)}\) even when all of them are admitted, by the same ratio count on the full native cubic. For \(\gamma<1/4\), choose \(\epsilon\) additionally so \(4\gamma+2\epsilon<1\). Then all but \(n^{-c_1}\) of the \(k_1\)'s, for some fixed \(c_1>0\), have fewer than \(n^{1-c_1}\) possible native pairs in (2). This is a true physical lift-box count, not a claim that the *exceptional* third digits chosen by a high-energy exact matching are typical. In particular translating a pure score label or weighting only the observed digit would not supply the required independence.

[Finite regression](../experiments/check_support_native_matching_first_score_digit.js) checks all \(D\) first prescribed digits on several genuine \(D=11\cdot23\) native pairs in one short lift square, confirms the exact cubic expansion in actual integers, and tabulates the smaller reachable sets of second digits. None of these tests, or the diffuse asymptotic construction, asserts a superquadratic exact additive energy lower.


## 3. Maximal modular energy but much smaller exact energy on the same true matching

Number the \(m\) chosen native edges and prescribe their first digits \(k_{0,i}=i\), \(1\le i\le m<D/4\). The actual score residues modulo \(D^2\) form the genuine progression \(1+D,1+2D,\ldots,1+mD\), regardless of the independent lift choices. Hence their **modular** fourth energy on four distinct physical pairs is \(\asymp m^3\): the additive relation of the indices has \(\asymp m^3\) solutions and all underlying matching endpoints are disjoint. These are not abstract root-slot residues; the scores really are the cubes of the selected positive integers. However, an **exact** rectangle among these scores must be one of the \(O(m^3)\) index rectangles (there is no wrap modulo \(D\) on this index interval). Condition on three of its independent lifts. The fourth true score is then an exact prescribed integer, and at most \(L\) actual positive lift pairs can have that exact value by its genuine binary-sum divisor bound. We sample from the grid of cardinality \(\gg N^2/D\) just established. Thus the expected private exact fourth energy is at most
\[
                      O(L m^3 D/N^2)=n^{2+3\gamma+o(1)} .
\]
By Markov this allows actual simultaneous lifts with both geometric diffusion from §1 and private exact energy \(\ll n^{2+3\gamma+\epsilon'}\) for any fixed \(\epsilon'>0\), while their \(D^2\)-modular private energy is still \(\asymp n^3\). For \(\gamma<\delta/4\) and sufficiently small \(\epsilon'\), the exact bound is strictly below the energy ratio demanded by the actual scalar supplier \(n^{\delta-\gamma-o(1)}m^2\). This is a growing, critical-height **modular-to-exact separation**, including a dense real native arithmetic grid of first score digits and all earlier physical matching constraints. It is neither a counterexample to the exact quadratic receiver nor a proposed positive supplier of the exact superquadratic stock.
