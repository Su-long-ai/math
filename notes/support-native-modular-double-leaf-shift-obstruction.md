# Native finite-field data do not uniformly pay two full graph-phase closing leaves

**Sharp finite-field obstruction, not an integer common-lift counterexample.** The same original good prime, true raw target boundary slots, signed raw/score injection, live literal CP47 labels, and nonzero native crossed residues do **not** force a sublinear relative \((H,Q)\) phase intersection for two rooted leaf banks. There are field banks of size \(\gg p\) each and one prescribed relative shift with *all selected paired leaves* matching that shift. Thus the second shared-frequency closing-leaf saving must use extra arithmetic beyond this native finite-field data, such as a common exact integer carry lift or a second simultaneous true axis.

## 1. Two large banks on the native fixed-boundary surface

Let \(p>3\) be sufficiently large with \(p\equiv2\bmod3\), and take the actual pure cubic \(f(X)=X^3\). Cubing permutes the field and is odd, so signed raw injectivity and signed score injectivity are equivalent. Choose clean source chords \(c_1,c_2\) with the same nonzero native score \(G\), all four roots nonzero and distinct even up to sign. Such choices exist: take \(c_1=(1,2)\), \(G=-7\) for \(p\ne7\), choose the second endpoint of \(c_2\) and solve uniquely for its first endpoint. Only finitely many choices violate clean flags (the possible repetitions, signed repetitions and zero each give an equation of bounded degree; the two endpoints being equal would force \(G=0\)).

Choose two distinct fixed target boundary roots \(a_1,a_2\), neither zero nor equal up to sign to each other or any source root. In bank \(i\) use the native chord-ordered tuple \((a_i,b;c,d)\) based on
\[
 a_i^3-b^3=c^3-d^3.
\]
Every \((b,d)\) has exactly one \(c\), and every \((c,d)\) has exactly one \(b\). Thus this is a true native fixed-boundary surface of \(p^2\) ordered root tuples. A specified value in **any** of the three remaining slots occurs in at most \(p\) tuples. Require both target scores and \(G-(a_i^3-b^3)\) nonzero, both port gaps and both pencil denominators live, and both full quotient factors nonzero and defined. Remove any zero root, any extra signed repeats with the two fixed boundaries or source, and any signed repeat among the three variable slots.

All these cuts remove \(O(p)\) tuples. For one variable slot against a constant this follows from the at-most-\(p\) fibre. For two variable slots up to sign, substituting their relation into the pure cubic score either fixes the third root or determines one slot after choosing the other, again \(O(p)\); here \(2\) is a unit and cubing is bijective. On the first port the live quotient polynomial tests are in \(b\), with nonzero leading terms (the source gap \(j\), source score \(G\), and \(a_i-X_1\) are nonzero). On the companion port the nontrivial tests are nonzero fixed-degree polynomials in the free \((c,d)\) coordinates: the phase numerator contains the genuine quadratic \(j_2^2(c^2+cd+d^2)-G(c-d)\), and the cofactor denominator has leading term \(cd(d-c)\). Their zero sets have \(O(p)\) points by the elementary polynomial bound. The original one-port reversal lemma ensures the negative port is the same live quotient up to its nonzero gauge. This leaves native banks \(L_i\) of size \(p^2-O(p)\).

For each member of \(L_i\), attach only its original ordered complete phase \(\Phi_i=(H_i,Q_i)\) from the [true fixed-boundary theorem](support-full-graph-hq-fixed-physical-boundary-fibre.md). Here \(Q_i\ne0\) and every individual label has at most 150 preimages \(L_i\). No auxiliary coordinate is used.

## 2. A nontrivial prescribed shift supports linearly many fully private pairs

Among \(L_1\times L_2\) exclude crosses with a signed coincidence among the six variable roots and crosses with the same native first target score \(D\). The variable-root fibre bound gives \(O(p^3)\) bad pairs for coincidences. For the same-score cut, fixing the score fixes \(b\) in each bank, leaving at most \(p\) choices there; summation again gives \(O(p^3)\). Thus \(\gg p^4\) ordered good pairs remain.

Partition by their exact relative group shift
\[
 (h,q)=\Phi_1\Phi_2^{-1}=(H_1-H_2,\ Q_1/Q_2).
\]
For each shift, fixing the first target determines the complete absolute label of the second, hence gives at most 150 choices. There are only \(O(p)\) shifts with \(h=0\) or \(q=1\), accounting for \(O(p^3)\) pairs. Among the remaining shifts there is one with \(\gg p^2\) pairs. At this fixed shift any specified signed root occurs in \(O(p)\) pairs: it can occupy any of six variable slots, has \(O(p)\) choices of the tuple on that side, and the opposite label cap pays the other tuple. Choose pairs greedily, forbidding reuse of any of their six signed variable roots. Each choice destroys \(O(p)\) pairs, so this produces \(\gg p\) fully private pairs.

Their two projected banks have that same linear size, both fixed boundary roots stay distinct, and the sources, boundaries and all variable roots obey the indicated signed raw/score masks (the formal fixed boundary itself may appear in every member of its own bank). Every selected pair has its original distinct native target scores and the *same* nontrivial two-coordinate relative shift. This is maximal-order coherent relative collision at the level of the native root count, even though the absolute rooted fixed-phase multiplicity remains bounded. The true \(\delta\) in each ordered record transition is nonzero; no replacement phase, coincident target root, or diagonal group shift is involved.

## 3. What this does and does not exclude

This rules out a universal \(o(p)\) two-leaf relative collision bound based solely on the old prime's clean residue roots, the native score equation at a genuine fixed target boundary, and the full native graph phase. It also shows why the extra true profile-roster hypothesis in the [two-leaf estimate](support-shared-graph-phase-two-closing-profile-rosters.md) is substantive. An upper for real scalar records might nevertheless use **that all these original quartets must lift to the very same nonzero exact integer \(t\)**, or additional original other-prime or common-boundary constraints. These finite-field tuples have not been lifted to such a common \(t\), and individual residue representatives are not evidence of such a lift. This does not refute the scalar eighth bound, a proof using exact input, or the existence of further genuine integer structure.

[Regression](../experiments/check_support_native_modular_double_leaf_shift_obstruction.js) checks the stated flags, distinct native first target scores, common full nontrivial shift and globally private variable roots for \(p=47,71,101,137,167\). The deterministic scan finds before greedy packing respectively \(134,890,3100,7690,13685\) phase-matched pairs; after packing it retains \(2,3,6,8,11\) private pairs at those small primes. The asymptotic argument is the degree-and-greedy proof above, not an inference from the finite counts.
