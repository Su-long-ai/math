# The genuine native Mellin TT* agreement of a physical frame is a point-line incidence, not an extra H tag

Use the *actual* nonzero C01 multiplicative atom W(i,d)=(A_d-A_i)(B_d-B_i) over the native prime field F_p, where (A_i,B_i),(A_d,B_d) are the two physical pair potentials. With nonnegative row and column masses of totals W_s,W_t, the rectangle selected by one and the same multiplicative character in Schatten fourth satisfies

    W(i,d) W(i0,d0) = W(i,d0) W(i0,d).

Further additive relative-voltage agreement may be required by the original joint operator; it can only shrink this nonnegative support. We neither fix an absolute H nor substitute a different Mellin phase. Inside a potentially signed expansion, taking absolute values is an upper bound, not a new scalar lower.

Fix an actually live frame (i0,d0), and write a0=A_i0,a*=A_d0, b0=B_i0,b*=B_d0. On the nondegenerate physical slots set

    u=(A_i-a0)/(a*-A_i),    x=(A_d-a*)/(A_d-a0),
    v=(B_i-b0)/(b*-B_i),    y=(B_d-b*)/(B_d-b0).

Each is an injective fractional-linear change of its one true potential coordinate, since the reference edge is live. The anchored scalar cross-ratio in A is exactly 1+u x, and the one in B is exactly 1+v y. Consequently, if u,v,x,y are all nonzero, the original Mellin condition is *equivalent* to

    u^(-1) x^(-1) + v^(-1) y^(-1) = -1.

Thus the row (u^-1,v^-1) is an actual point and the target (x^-1,y^-1) is an actual line, normalized by fixed nonzero constant. Distinct target potential pairs give distinct lines. In particular two distinct source potential points share at most **one** nondegenerate target potential pair in this frame, not simply a generic finite fibre. There may still be physical multiplicity within each potential pair. The frame itself was excluded from this chart; it is not a second unknown target. Symmetrically each two distinct target lines have at most one nondegenerate common source potential point.

Here is a weighted bound accounting also for every excluded zero numerator. Normalize row and column masses so each totals 1. Let U,V be their maximum masses at a fixed ordered pair of potentials, and let U_A,U_B,V_A,V_B be the maximum single-coordinate masses. The mass of agreeing (i,d) for **each fixed live frame** is at most

    U+V+U_A V_B+U_B V_A + min{sqrt(U+V), 1/p+sqrt(p U V)}.

If ux=0, agreement requires vy=0. The four possible clauses are respectively repeated row-potential pair, repeated column-potential pair, equal row A plus equal column B, or equal row B plus equal column A; they give the four displayed collision terms. Denominator zeros are nonlive edges. For the remaining actual weighted incidences let alpha_x,beta_l be the transformed masses at points and lines. Cauchy and the unique line through two distinct points give I² <= sum alpha_x² + max_l beta_l <= U+V. Alternatively complete to the projective plane by zero masses. Its incidence matrix N satisfies NN^t=pI+J, with constants singular value p+1; the constant term is (p+1)/(p²+p+1)<=1/p and the nonconstant part is bounded by sqrt(p)||alpha||2||beta||2<=sqrt(p U V). This last estimate is the weighted form of [Vinh's finite-field spectral incidence inequality](https://doi.org/10.1016/j.ejc.2011.06.008). Integrating over actual frame masses gives the same fraction of the unrestricted positive fourfold mass W_s² W_t² for all native Mellin-flat quadruples. No artificial joint-character replication is used.

**Actual fixed-carry inputs.** At an already-retained nonzero exact carry t a record consists of genuine pairs U0,V0 with T_Z(U0)-T_Z(V0)=t, matched modular scores, and potentials A=phi(U0),B=phi(V0), phi(pair)=sum of 3·root² (plus constant if used). Suppose the physical support is raw residue-injective at p. A single fixed value of A is realized by at most O(n D) true records: choose the first true U0 root; the square residue of its mate is fixed (at most two choices); the exact integer score of the other pair is then fixed, with D=M^{o(1)} actual representations on the one-sign tail. The same proof works backwards for B. In any uniformly weighted (or subpower-comparable padded) N-record fixed-t inventory all six caps above are therefore <=n^{1+o(1)}/N. For two such inventories of size about N>=n^(1+delta) the exact native Mellin fourth-frame agreement is at most n^(-delta/2+o(1)) of N^4, even without using the relative H condition. This is a real density loss at every crowded exact-t block, not a bound for every individual target fibre. With nonuniform original row weights, use the weighted formula and the true masses rather than declaring them flat; an untagged complete-row family cannot borrow the single-coordinate fixed-t cap without a separate argument.

**Residual.** A power-saving upper on the fraction of native agreements does not by itself generate a positive-density lower from a scalar E8 counterexample, prove absolute-H occupancy, or compare the desired n^-1 normalization to the actual relative spectrum. The gauge frame uses precisely one native character. A possible next route is a stronger weighted prime-field incidence/L² estimate for these actual point and line distributions, or a true cubic bound on concentration of the source/target masses at Möbius images. General arbitrary field labels may obey a different extremal geometry; they are not substitutes for the exact W factorization.