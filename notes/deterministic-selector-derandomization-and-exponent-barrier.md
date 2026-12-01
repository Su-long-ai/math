# A05 — deterministic selector, repeated-root removal, and the square-root exposure barrier

**Status.** The unrestricted scalar eighth remains open.  This note proves a deterministic version of the physical selector, removes an unnecessary mixed-coefficient obstruction from its proof, and identifies exactly why the present completion budgets do not enlarge the core beyond square-root size.  It also gives a genuine low-height obstruction to any theorem asserting a near-linear hereditary diagonal core for every input.

Throughout, (Pinmathbb Z[X]) is a fixed cubic, (Usubset[1,M]capmathbb Z), (N=|U|), and after discarding (O_P(1)) exceptional roots we work on an injective monotone tail.  The discarded roots are harmless for all weighted norms below.

## 1. Same-side repeated roots do not belong in the random bad event

Let
[
 F(alpha)=sum_{xin A}w_x e(alpha P(x)),qquad S_2=sum_{xin A}|w_x|^2.
]
The binary sum divisor estimate used in the existing selector proof gives, uniformly in the integer (u),
[
 #{(x,y)in A^2:P(x)+P(y)=u}ll_{P,eta}M^eta.
]
Hence by Cauchy on each pair-sum coefficient,
[
 |F|_4^4ll_{P,eta}M^eta S_2^2. 	ag{1}
]

Put
[
 D(alpha)=sum_{xin A}w_x^2 e(2alpha P(x)).
]
Then (|D(alpha)|le S_2).  The part of (F^2overline{F}^2) in which the two positive slots coincide is contained, as a coefficient polynomial, in (Doverline{F}^2). Therefore
[
 |Doverline{F}^2|_2^2
 =int_{mathbb T}|D|^2|F|^4
 le S_2^2|F|_4^4
 ll M^eta S_2^4. 	ag{2}
]
The same estimate handles coincidence of the two negative slots.  Double counting the pattern in which both same-side pairs coincide is harmless.  Opposite-side coincidences are already paid by the cancellation argument in
`physical-random-selector-lambda-eight.md`.

Consequently, for the weighted eighth it is enough to control **only ordered records with four distinct physical roots**
[
 P(x_1)+P(x_2)-P(x_3)-P(x_4)=t. 	ag{3}
]
If every exact (t) supports at most (K) such records inside (A), then Cauchy at each (t), followed by summation of squared record weights, gives
[
 |F|_8^8ll_{P,eta}(K+M^eta)S_2^4. 	ag{4}
]
Thus the mixed-coefficient binary curves created only by same-side equalities are not a genuine selector obstruction.

## 2. Improved exposure table for four-distinct records

Expose an (r)-tuple of records satisfying (3), appending one record at a time.  Suppose the new record introduces (j) new physical roots and its other (4-j) slots are fixed to previously exposed distinct roots.  The number (B_j) of possible completions obeys
[
 B_4ll M^sN^2,qquad
 B_3ll M^sN,qquad
 B_2ll M^s,qquad
 B_1ll 1. 	ag{5}
]
Indeed:

* (j=4): fix two of the four roots, then use the unit-coefficient binary sum/difference divisor bound for the other two.
* (j=3): after the old root is prescribed, fix one new root and use the same binary bound on the remaining two.
* (j=2): the remaining two unknowns already satisfy a unit-coefficient binary sum/difference equation.
* (j=1): a nonconstant cubic equation has (O_P(1)) roots.

This is strictly cleaner than the previous table because no coefficient (2) is created.

For a Bernoulli selector of density (ho), every appended record with (j) new roots carries the factor (ho^j).  At (hole N^{-1/2}), all four products
[
 ho^4N^2,quad ho^3N,quad ho^2,quad ho
]
are (O(1)).  The same factorial-moment argument therefore proves the original simultaneous (M^eta) bound, now using only four-distinct records.

## 3. Finite deterministic derandomization

Fix (sle csqrt N), an integer (r), and (L=lfloor M^etafloor) with (Lge r).  For each admissible exact defect (t), let (Z_t(A)) be the number of ordered four-distinct records (3) in an (s)-subset (Asubset U).  Define
[
 Phi(A)=sum_trac{(Z_t(A))_r}{(L)_r}. 	ag{6}
]
The factorial-moment proof from Section 2, with (r) large and the small divisor exponent chosen below (eta), gives
[
 mathbb EPhi<1 	ag{7}
]
for a uniformly random (s)-subset, after the same (O(M^3)) union budget used in the original proof.

Now reveal membership one root at a time while keeping the final cardinality exactly (s).  At every step the current conditional expectation of (Phi) is the convex combination of the two legal next conditional expectations (include/exclude, with the hypergeometric remaining quota).  Choose a legal branch with conditional expectation no larger than the current one.  At termination,
[
 Phi(A)<1,
]
so no (Z_t(A)) can reach (L).  By (4), the resulting (A) satisfies the simultaneous weighted diagonal eighth for all complex weights.

This is a genuine deterministic finite extraction algorithm.  It is not claimed to be polynomial time; exact conditional expectations may be evaluated by exhaustive enumeration.

The same argument applied to a random (q)-coloring with (qasympsqrt N) gives more: there exists a deterministic partition of (U) into (q) classes such that **every color class** is hereditary weighted-(Lambda(8)) good.  Standard size potentials may be added so all class sizes are (N/q+O(sqrt{(N/q)log M})).  Thus the whole input admits a deterministic square-root-scale good coloring, not merely one good subset.

## 4. Exact black-box exponent ledger

At critical polynomial height write
[
 B_jle N^{eta_j+o(1)}.
]
A selector of size (N^{alpha+o(1)}) has density (ho=N^{alpha-1+o(1)}).  The same exposure/factorial-moment mechanism can work only when
[
 ho^jB_jle N^{o(1)}quad (1le jle4),
]
equivalently
[
 oxed{alphale min_{1le jle4}left(1-rac{eta_j}{j}ight).} 	ag{8}
]

For the currently proved four-distinct table (5),
[
 (eta_1,eta_2,eta_3,eta_4)=(0,0,1,2),
]
hence
[
 alpha_{m exposure}=rac12. 	ag{9}
]
The sole active square-root obstruction is the completely new four-root completion (B_4asymp N^{2+o(1)}).  The one-old-root term (B_3asymp N^{1+o(1)}) becomes the next barrier only after (B_4) improves.

This gives two useful conditional thresholds.

* Even if A07 proves the sharp generic fixed-level estimate (B_4le N^{1+o(1)}), while the present rooted triple extension remains (B_3le N^{1+o(1)}), this black-box selector reaches only
  [
  alphale 2/3. 	ag{10}
  ]
* If in addition one proves (B_3le N^{o(1)}), then the same mechanism reaches
  [
  alphale 3/4. 	ag{11}
  ]

A near-linear selector of exponent (1-arepsilon) through this mechanism would require at least
[
 B_4le N^{4arepsilon+o(1)},qquad
 B_3le N^{3arepsilon+o(1)}. 	ag{12}
]
Thus conditional expectation, iterative random sparsification, ordinary discrepancy splitting, or a BSS-style argument that only reproduces the same edge-exposure budgets cannot by itself give the requested near-linear core.

The heavy-level defect/resultant broadness theorem does **not** change (9): it lower-bounds effective support in (h,(h,q),R) on heavy scalar levels, whereas (B_4) and (B_3) are worst-case rooted completion counts at one fixed scalar defect.  A new theorem must connect broad ((h,q,R)) support to vertex/root incidence, not merely relabel the records.

## 5. A genuine obstruction to arbitrary-input near-linear extraction

There cannot be a theorem saying that every (N)-point input (Usubset[1,N^2]) has a near-linear hereditary diagonal core.

Take (P(x)=x^3) and
[
 U={1,dots,N}subset[1,N^2].
]
For every (Csubset U),
[
 4P(C)subset[4,4N^3],
]
so
[
 |4P(C)|ll N^3. 	ag{13}
]
But a hereditary weighted diagonal eighth bound with the usual (M^eta) loss implies, by the positive unweighted four-sum Cauchy argument,
[
 |4P(C)|gg rac{|C|^4}{M^eta}
 =rac{|C|^4}{N^{2eta}}. 	ag{14}
]
Combining (13)--(14),
[
 |C|ll N^{3/4+eta/2}. 	ag{15}
]
Since (eta>0) may be taken arbitrarily small, no (N^{1-o(1)}) core exists in this input.

This obstruction is low physical height and therefore does not prove that a **hypothetical critical counterexample** lacks a near-linear core.  It proves that any successful A05 enlargement must use counterexample-specific high-height/spread information; a generic derandomization theorem is impossible.

## 6. Consequence for A05

The strongest proved replacement is now:

1. deterministic square-root extraction and deterministic square-root good coloring;
2. same-side repeated roots are fully analytic and need no random control;
3. the exact remaining black-box barrier is (B_4=N^{2+o(1)}), followed by (B_3=N^{1+o(1)});
4. generic near-linear extraction is false;
5. the next viable route must exploit a relation between heavy-level broadness and **physical vertex incidence** (degrees/codegrees of roots inside the heavy four-record hypergraphs).

The next target is therefore a rooted heavy-level theorem: after trimming the genuine high branch, either a near-linear set of roots has uniformly sublinear heavy-level degrees, or a high-degree root set forces an already-paid arithmetic structure.  Merely proving more labels (h,q,R) does not advance the selector exponent.
