# Two affine fixed-level families separate actual resultant classes

This is an **exact admissible family**, not a lower bound challenging the target (M^eta n^5). At a common nonzero cubic level, it gives (n^{2-o(1)}) actual ordered pairs of four-blocks with different ordinary defects, both resultant cofactors large, no gap of either block dividing the other resultant, and a power-class graph of unbounded degree even with one full block fixed. A list based on only the first complete block need not have subpower size.

## Two independent exact parameters

For fixed positive integers (r<s,k), set (A_0=ks^2) and (B_0=-kr^2). For large positive (t) let
[
 (a,b;c,d)=(rt+A_0,st+B_0;rt-A_0,st-B_0).
]
The two terms in the cubic score linear in (A_0,B_0) cancel, since (r^2A_0+s^2B_0=0). The block has score (ell=2k^3(s^6-r^6)), ordinary defect (h=2(A_0+B_0)), and nonzero resultant
[
 R(t)=4A_0B_0ig((A_0+B_0)^2-(r-s)^2t^2ig)
      =C(t^2-v^2),qquad
 C=-4A_0B_0(r-s)^2>0,quad v=k(r+s).
]
Choose the following two sets of constants:
[
egin{array}{c|rrr|rrr|r}
 i&r&s&k&A_0&B_0&v&h\ hline
 1&11&20&4&1600&-484&124&2232\
 2&9&23&3&1587&-243&96&2688
end{array}
]
The equality follows from the exact integers
[
 (20^6-11^6)/3^3=(23^6-9^6)/4^3=2304757 .
]
Hence (ell_1=ell_2>0) for **all independent** parameters (t,u), while (h_1
e h_2). In each block the matching ((a,d),(b,c)) has both actual gap lengths (asymp M) for parameters (asymp M). The other matching has constant gaps; this example does not assert all four gaps in a block are long.

Join one block from each family by orienting the second in reverse, making positive roots (a_1,b_1,c_2,d_2) and negative roots (c_1,d_1,a_2,b_2). Across signs any equality of roots, of ordinary pair sums, or of square pair sums is a nonzero polynomial equation in the two parameters. For ordinary sums, matching a coefficient vector requires matching slope roles. The offsets among matching mixed pairs have nonzero differences because
[
 A_{0,1}-A_{0,2}=13,quad A_{0,1}-B_{0,2}=1843,quad
 B_{0,1}-A_{0,2}=-2071,quad B_{0,1}-B_{0,2}=-241 .
]
The same-family offset sums are nonzero. The square pair sums likewise require matching squared slope roles; their linear terms then differ, using (rA_0+sB_0
e0) within each family. Repeated roots on one sign are also cut by nontrivial linear equations. After discarding constantly many first parameters, each such polynomial excludes at most its degree many second parameters per first parameter. Order the positive roots as written. For a fixed first block, if (a_1^3+b_1^3+c_2^3) is any cube, the binary difference of two cubes equals the fixed nonzero (a_1^3+b_1^3), hence admits only (M^eta) possibilities for (c_2). Thus the distinguished triple exclusion holds after a divisor-small exception per first block. The total ordinary defect (h_1-h_2
e0) never vanishes.

## True multiplicative class separation

Let (mathcal P) be the prime divisors of the fixed integer (2C_1C_2v_1v_2). Choose a fixed positive multiple (D) of all (p^{1+max_i v_p(v_i)}), (pinmathcal P). In each family use parameters (Dt) with (Xle t<2X). At every (pinmathcal P), the valuations of (Dtpm v_i) are exactly those of (v_i). For (p
otinmathcal P), the two factors are coprime at (p), and the forbidden conditions (p^2mid Dtpm v_i) occupy just two residue classes modulo (p^2). The number of excluded (t)'s is at most
[
 2Xsum_{jge 3}j^{-2}+O_D(sqrt X)<(1-c)X
]
for large (X), from the interval count for each (p^2) and (p=O_D(sqrt X)). So a positive proportion of the parameters make the part of (R_i) outside (mathcal P) squarefree. For each family this prime-to-(mathcal P) product increases strictly with the parameter; the (mathcal P)-parts are fixed. Therefore for **any fixed (mge2)** the classes ([R_i]inmathbb Q^	imes/(mathbb Q^	imes)^m) are all distinct within that family, and the ratio ([R_2/R_1]) is injective in the second family for each fixed first block.

Pick (N=lfloorsqrt Xfloor) of the accepted parameters per family and take the union of their actual roots as the set (A). Then (Nle n=|A|le8N) and take (Masymp X), with a fixed sufficiently large constant to include all roots. For any fixed small (eta>0) removing the public exclusions costs only (O_eta(NM^eta)) of the (N^2) pairs, and each remaining row has (gg n) distinct classes. This meets the density requirement of the public statement for (0<eta<3/2), for large (X). A family of (J) supplied ratio classes per first full block catches at most (NJ) pairs of this construction. The count of actual tuples here is only of order (n^2), not (n^5).

## Not one of the small cofactor or shared-gap cases

Any divisor (gge cM) of the first (R_1) can divide (R_2(Du)) for only (O_eta(M^eta)) of the interval parameters (u). Indeed the fixed-prime factor in (R_2(Du)) is constant. If it does not supply the required valuations there are no solutions. Otherwise the prime-to-(mathcal P) part of (g) is squarefree on these accepted parameters and has size (gg M). Modulo its prime factors we have (Duequivpm v_2), giving only (2^{omega(g)}) progressions of pitch (gg M). For (c>0) fixed each progression has only (O_c(1)) representatives. Enumerate divisors (g) of the first (R_1): this shows all but (M^eta) partners per row have (gcd(R_1,R_2)le M). Since both (|R_i|asymp M^2), both reduced cofactors are then (gg M), far larger than (n). Also, in any interval of fixed length (O(n)) of possible differences (R_2-R_1), at most one partner occurs for large (M), by monotonicity and derivative of order (M).

For the two long gaps of the second block to divide (R_1), an exact linear gap value must be among its divisors, again only a divisor number of parameters. A long gap from the first block dividing (R_2) is covered by the preceding congruence argument with (gasymp M). For the constant gaps it suffices to compare prime-adic valuations: (3200) and (968) from the first block have factors (5) and (11) respectively, neither dividing (R_2(Du)). In the other direction, (3174) from the second block contains (23), absent from (R_1(Dt)); (486=2cdot3^5) has too much (3)-adic valuation since (v_3(R_1(Dt))=4). These claims follow from the displayed (C_i,v_i) and the prescribed divisibility of (D). After the stated removals the family is genuinely outside the small numeric cofactor and cross-gap-divisibility cuts. This is an obstruction to a **pointwise** short-list argument for this fixed decomposition, not to an actual weighted estimate and not to the use of different decompositions.

[Finite reproducible checks](../experiments/resultant_two_family_checks.py) confirm the identities, prime-support bookkeeping and selected admissible pairs; the asymptotic arguments above do not rely on the computation.
