# B07 checkpoint 12 — a rooted two-level strip path code

**Status: PROVED structural extraction and exact integer curve avoidance; no global upper yet.** This takes the latest fifth-threshold rooted strip as input. It is a new score-level code, not A05's physical-root midpoint code and not a claim that the scalar eighth is closed.

## 0. Source and scope

Source: `notes/support-rooted-private-score-strip.md`, support-integration commit `38a5eb074ebb18893b1d7643bf6feb463d38fc8a`, especially §§2–4. Its hypotheses include the original four padded row denominators, the genuine near-(n) two-prime supplier, fixed positive-sign/depressed-cubic sector, and the pairwise label-codegree bound (Lambda=M^{o(1)}).

Only `auxiliary/B07/` is changed on this branch.

## 1. Exact two-level strip coordinates

Fix one rich anchor ((a,b_1,b_2)) and its (L=n^{delta-o(1)}) actual rows (c_r). Write
[
 d_{j,r}=b_j+c_r-a,qquad
 t_j=a-b_j,qquad u_r=a-c_r,qquad j=1,2.
]
Every row contains two genuine records, with the exact identities
[
 a-b_j=c_r-d_{j,r}=t_j
e0,qquad
 a-c_r=b_j-d_{j,r}=u_r
e0.                    	ag{1}
]
The two fixed levels (t_1,t_2) are distinct because (b_1
e b_2). Their original native primes (p_1,p_2) remain attached to the same actual rows. Each row also has an admissible switched prime (q_rmid u_r), with (q_r
mid t_1t_2). All equations are integer equalities; no residue replacement is made.

The support strip already supplies, after a power-sized thinning, exactly one of:
- all six moving roots per row and the selected (q_r)'s are mutually private;
- one common switched prime, with all moving roots private;
- one common physical endpoint in a fixed moving slot, with the other moving roots and selected switched primes private.

A two-row (2\times2) rectangle is not enough for a two-coordinate code: its first turn is (d_{1,r}-d_{2,r}=b_1-b_2=t_2-t_1), a constant. Use **three rows** instead.

## 2. Full divisor-set refinement

For each row let
[
 mathcal Q_r={q	ext{ in the switched bank}:qmid u_r, q
mid t_1t_2}.
]
Polynomial height and the lower bound on bank primes give (|mathcal Q_r|=O(1)). The same rooted residue argument used in the source strip bounds the co-occurrence of any admissible (qinmathcal Q_r) with any moving physical root by (Lambda=M^{o(1)}).

Let (L) be the original strip length.

- If some (q) belongs to at least (L^{1/2}) of the sets (mathcal Q_r), retain those rows. The source's common-root alternative is impossible on this subset: that root and (q) would co-occur in at least (L^{1/2}ggLambda) rows. Thus all moving roots are private and one switched prime (q) is common.
- Otherwise every (q) occurs in fewer than (L^{1/2}) rows. Greedily retain rows with pairwise disjoint (mathcal Q_r); each chosen row deletes at most (O(L^{1/2})) rows, so at least (L^{1/2-o(1)}) remain. The original root trichotomy leaves either all moving roots private or one common physical endpoint in a fixed slot.

Hence there is a substrip of length
[
                         L_*ge L^{1/2-o(1)}=n^{delta/2-o(1)}
]
with one of two robust forms:

**Shared-(q):** all moving roots are private and one admissible (q) divides every (u_r).

**Private-(q):** the full admissible prime sets (mathcal Q_r) are pairwise disjoint; moving roots are either all private or share exactly one endpoint in one fixed slot.

This strengthens “the selected labels differ”: in the private case no admissible switched-bank prime for one row divides (u_s) on another retained row.

## 3. Three-row two-increment code

Take three distinct retained rows (r_0,r_1,r_2). Define
[
 Delta_1=u_{r_0}-u_{r_1}=c_{r_1}-c_{r_0},qquad
 Delta_2=u_{r_1}-u_{r_2}=c_{r_2}-c_{r_1}.       	ag{2}
]
Both are nonzero because the moving exact scores were made distinct. The six records from these three rows retain **both** exact levels (t_1,t_2), not just their residues.

The switched-prime behavior is now exact:

- In the shared-(q) case, (qmidDelta_1,Delta_2), while (q
mid t_1t_2).
- In the private-(q) case, choose (q_rinmathcal Q_r). For adjacent rows, (q_{r_0},q_{r_1}) are units on (Delta_1), and (q_{r_1},q_{r_2}) are units on (Delta_2). Every (q_r) is also a unit on both fixed levels.

If the private-(q) alternative has one common physical endpoint in a fixed slot, then (Delta_1,Delta_2) are true binary score differences of the other endpoints in that slot. This follows because the score difference between any two rows is the same in all three moving slots:
[
 c_r-c_s=d_{1,r}-d_{1,s}=d_{2,r}-d_{2,s}.
]
Thus the common-root alternative is not silently treated as endpoint-disjoint; it gives a stronger rooted binary-difference decoder.

## 4. Rooted fibre bound

Fix the six physical anchor roots representing (a,b_1,b_2), and fix the actual middle-row chord in one of the three moving slots (c,d_1,d_2). Its score determines (u_{r_1}), since each slot differs from (c_{r_1}) by a fixed anchor offset. Then (2) recovers
[
 u_{r_0}=u_{r_1}+Delta_1,qquad
 u_{r_2}=u_{r_1}-Delta_2.
]
Consequently all nine moving score values
[
 c_r=a-u_r,quad d_{1,r}=b_1-u_r,quad d_{2,r}=b_2-u_r
 qquad(r=r_0,r_1,r_2)
]
are fixed. Each is a nonzero exact binary cubic score and has (M^{o(1)}) actual ordered physical lifts by the existing divisor-fibre lemma. The whole rooted six-record pattern therefore has at most (M^{o(1)}) physical completions.

In the common-root alternative, fix the middle chord in the common-root slot; this fixes the common endpoint and its middle partner, and the same reconstruction applies. This is a score-level code with an actual physical root anchor, not a replacement of the physical data by arbitrary score labels.

## 5. Exact integer algebraic-curve avoidance

Fix a middle row (r_1). Let (mathscr F_{r_1}) be any pre-supplied menu of (S) nonzero polynomials
[
 F(X,Y)inmathbb Q[X,Y],qquad deg Fle d,
]
which may depend on the full anchor and middle-row data, but is fixed before choosing (r_0,r_2). If (Sdle L_*/4), then
[
 #{(r_0,r_2): r_0,r_2,r_1	ext{ distinct and }
 F(Delta_1,Delta_2)
e0 orall Finmathscr F_{r_1}}
 gg L_*^2.                                             	ag{3}
]
Indeed, for each (F(X,Y)=sum_j f_j(X)Y^j), the specialization (F(X,Y)equiv0) as a polynomial in (Y) occurs at at most (d) values of (X). Since (u_{r_0}) are distinct, this excludes at most (d) choices of (r_0). For every other (r_0), (F(Delta_1,Y)) is a nonzero polynomial of degree at most (d); since (u_{r_2}) are distinct, it excludes at most (d) choices of (r_2). Union over the menu costs at most (Sd) choices in either coordinate.

Thus every middle anchor supports (gg L_*^2) two-increment codes outside any menu of (Sll n^{delta/2-o(1)}/d) exact integer algebraic curves, and there are (gg L_*^3) rooted three-row paths in total.

**Boundary:** this is an exact (mathbb Q)-polynomial avoidance statement. It does not assert a finite-field version modulo (p); such a version would need an additional injectivity hypothesis for the (u_r) modulo (p). Nor does it imply that a nontrivial B04 commutator jet or B08 scalar saving is automatic.

## 6. Exact regression

`experiments/rooted_two_level_strip_path_code.py` replays a genuine pure-cube strip with
[
a=-728,quad (b_1,b_2)=(-32445,56000),quad
(p_1,p_2)=(197,1013),
]
[
(t_1,t_2)=(31717,-56728),
]
and three rows
[
(c_r,q_r,d_{1,r},d_{2,r})=
egin{cases}
(75411,149,43694,132139),\
(-6769,863,-38486,49959),\
(100611,467,68894,157339).
end{cases}
]
It verifies all six exact records, 24 distinct physical roots including the fixed anchors, the two native prime marks, three pairwise-disjoint switched prime sets, both two-increment identities, the rooted reconstruction, and six ordered code points avoiding a fixed menu of six nonzero integer polynomials. This is a finite exact control of the private-prime/private-root branch, not an asymptotic example.

## 7. Next

Feed this rooted two-level code into the B08 joint-shape/dual-switch map and B04's shared-anchor jet menu. The discriminating question is whether the exact two-level constraints force a nonzero bounded-degree polynomial in ((Delta_1,Delta_2)), or whether the path family can be made to avoid the full current bad-jet menu while retaining the original four row denominators. Keep the common-(q) and common-root alternatives separate in that test.

The unrestricted scalar eighth and the B07 global weighted upper remain OPEN.
