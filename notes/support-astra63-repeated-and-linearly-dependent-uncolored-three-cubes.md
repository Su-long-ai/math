# Repeated directions and prescribed linear dependence shrink the uncolored top-face menu

**Conditional on the same critical low-fold stock; not a supplier of a cube, and not the unrestricted scalar bound.** This refines the [uncolored third-face carry polynomial](../checkpoints/original-uncolored-third-face-early-carry-polynomial.md) on patterns where the three true second-digit steps are dependent **in a specified way**. The actual modular directions may be chosen after the source row; the patterns' prescribed coefficients are fixed in advance, or drawn from an explicitly budgeted small dictionary.

Use the mainline definitions \(p\asymp n^\beta,\ m=n/p,\ H=1+M/p^2=m^{2+o(1)}\), common \(K_2,K_3\) of sizes \(m^2n^{o(1)},n^{o(1)}\), and \(B=3ar+b,\ L=f'(r)=(B^2+\kappa)/(3a)\). In addition every specified residue fibre of \(K_2\bmod p\) has size \(n^{o(1)}\): subtract one fixed element in that fibre from all its elements, and use the \(p^3\)-kernel bound on the **doubled, still fixed** score-difference fold. This is not inferred from the cardinality of \(K_2\) alone.

For any \(\beta>4/5\) discard the early \(O(H|K_2|)\) bad residues from the mainline. If a three-cube with nonzero steps \(h_i\) occurs in the unique authentic second-digit lifts, its integer Boolean second-face coefficients are \(p c_i\), \(|c_i|\ll H\), and the complementary score-face readings are \(p^2 k_i\), \(k_i\in K_2\); the true third score face is \(p^3 v,\ v\in K_3\). With indices \(i,j,k\) complementary, over the original prime
\[
   T_i=k_i-Lc_i=2B h_jh_k,\qquad
   v=2(h_1h_2h_3)\left(3a+2B^2\sum_i c_i/T_i\right).
\tag{1}
\]
These are the genuine integer carry menus. The mainline even--odd polynomial excludes at most a bounded number of \(B\)'s per fixed full menu. In particular it does not require the genuine integer top face to vanish.

## 1. Equal directions cost fewer distinct integer labels

* If \(h_1=h_2\), then by injectivity of the **true** lifts the vertices are invariant under swapping coordinates 1 and 2. The two corresponding complementary second-face coefficients and readings satisfy \(c_1=c_2,\ k_1=k_2\) exactly, not just modulo \(p\). Hence only \(O(H^2|K_2|^2|K_3|)=m^{8+o(1)}\) full menus are needed. For every fixed \(\beta>8/9\) this lets one delete a power-small fraction of the true roots and forbid any cube of steps \((h,h,d)\) with \(h,d\ne0\) in **every remaining whole** row. Coordinate reversal covers steps equal up to sign. Consequently at most one three-term progression start occurs for each fixed nonzero step in each remaining row: two different starts give exactly such a cube.
* If all three steps equal (up to reversal), the six complementary integers collapse to one pair \(c,k\). The count is \(O(H|K_2||K_3|)=m^{4+o(1)}\), so the same uncolored conclusion holds for four-term progressions already at every fixed \(\beta>4/5\). For example, putting \(T=k-Lc=2Bh^2\) the actual relation is
\[
      9T(aT+2 B^2c)^2-2v^2 B^3=0.
\]
The first expression is even and not identically zero (if \(c\ne0\bmod p\), \(aT+2B^2c\) has leading coefficient \(5c/3\)); otherwise \(T\) is the required nonzero constant. This also covers \(v\equiv0\bmod p\) even when the true integer top face is nonzero.

The root loss uses the same true raw residue second moment as the mainline, not a new uniformity assertion about each residue.

## 2. A fixed linear relation eliminates one \(K_2\) menu entry

Suppose \(h_3=\lambda h_1+\mu h_2\) for one prescribed pair \(\lambda,\mu\bmod p\), not both zero, and all three steps are nonzero. Then
\[
       W=\lambda T_2+\mu T_1=2B h_3^2\ne0,\qquad
       T_3=T_1T_2/W .
\]
Consequently (1) implies the polynomial equation in the row parameter \(B\)
\[
 \left[3aT_1T_2
       +2B^2\big((c_1+\lambda c_3)T_2+(c_2+\mu c_3)T_1\big)\right]^2
                 -2v^2 B^3 W =0.                                   \tag{2}
\]
This equation has bounded degree and does not contain \(k_3\). We can charge its nonidentically zero instances by \(H^3|K_2|^2|K_3|=m^{10+o(1)}\) early menus. We next account for instances where it vanishes identically rather than assuming genericity.

At a true occurrence \(W\) is a nonzero polynomial. Parity (even minus odd) forces \(v=0\bmod p\) if (2) is identically zero, and also forces the bracket to be the zero polynomial. Write
\[
          3aT_i=J_i-c_i B^2,\qquad J_i=3a k_i-\kappa c_i .
\]
If both \(J_1,J_2\) are nonzero and \(T_1,T_2\) are not proportional, a nonconstant one of these has a nonzero pole distinct from the other's pole when the bracket is divided by \(T_1T_2\) and viewed in \(B^2\). At each such pole the corresponding coefficient \(c_i+\{\lambda,\mu\}_i c_3\) has to vanish. Any remaining term from a constant \(T_i\) is linear in \(B^2\) and cannot cancel the nonzero constant \(3a\). This contradicts the identically zero bracket. Thus exceptional menus satisfy \(J_i=0\) for one \(i\), or \(T_1,T_2\) proportional. A \(J_i=0\) specifies \(k_i\bmod p\) from \(c_i\). Proportionality gives \(c_1 k_2=c_2 k_1\bmod p\); if some \(c_i\ne0\bmod p\) this again specifies the other \(k\) residue. If both \(c_i\)'s vanish mod \(p\), both \(T_i\) are nonzero constants and the bracket has nonzero constant term, so there is no exceptional identity.

In all genuine exceptional menus one \(k_1\) or \(k_2\) has only \(n^{o(1)}\) choices. Restore the full mainline nonzero polynomial with \(k_3\), still paying only \(H^3|K_2|^2 n^{o(1)}\). Thus for every fixed \(\beta>10/11\) a power-small raw deletion forbids the linearly-dependent cube for every row, with useful slack for any prescribed dictionary of such pairs smaller than the margin \(p/m^{10}\) by a power. One example is \(h_3=h_1+h_2\), where the base and shifted face have a genuinely repeated vertex. This does **not** apply to a dependence chosen with arbitrary coefficients after seeing the cube.

These statements are local sharpening of row deletions. They do not give a positive density of progression patterns in a general raw digit set, much less a scalar moment closure.

## 3. Keeping one real auxiliary colour permits earlier prime scales

One can trade off the all-row conclusion against one genuine raw colour exactly as in the mixed-colour constructions. Pick a typical distinct prime \(s\asymp m^\gamma\), with \(\gamma<1\) fixed and close to one, and put all vertices in one genuine common class \(a_s\bmod s\). The real colour and \(p\) predate the chosen row and its pattern. The needed simultaneous projections in fixed score folds are:
* at \(p^2s^2\), at least \(p^2s^2 n^{-o(1)}\) genuine classes;
* at \(p^3s^2\), at least \(n^{2-o(1)}\) genuine classes if \(3\beta+2\gamma(1-\beta)>2\).

To obtain these without assuming independence, fix largest real score fibres at \(p^2,p^3\), normalize them, then choose \(s\) typical at the second power for those two fixed low-fold sets; lift by one representative at the outer \(p\)-power. If \(p^3\) alone is above the \(n^2\) scale it already supplies the second bound. Thus each actual \(k\in K_2\) residue modulo \(s^2\) has at most \((m/s)^2n^{o(1)}\) genuine choices, and each joint \(k\bmod p s^2\) fibre has only \(n^{o(1)}\) choices. The standard raw second-moment averaging is simultaneously available for the paired cells \((r,a_s)\).

For the initial top raw carry \(J\), equality of the real \(s\)-colours gives \(s\mid J\), and comparison of the true Taylor formula at \(a_s\) gives
\[
     k=\Delta f/p^2\equiv f'(a_s)J\bmod s^2.
\]
When \((2-\gamma)(1-\beta)<\beta\), every possible nonzero \(J\) is nonzero modulo \(p\), because \(J/s\) has magnitude \(O(H/s)<p\). As in the single-prime general row argument, each \(J,k\) prices at most two \(r\bmod p\). For each \(a_s\) the entire early nonzero-raw-carry budget is therefore
\[
                   (H/s)(m/s)^2 n^{o(1)}=m^{4-3\gamma+o(1)}. 
\]
The top raw lift vanishes on all remaining genuine cells. Each complementary two-face \(c_i\) is likewise a multiple of \(s\), and its true reading \(k_i\) is constrained by \(k_i\equiv f'(a_s)c_i\bmod s^2\), since its raw alternating difference is \(p^2 c_i\). The true top \(\Delta f\) is now divisible by \(p^3s^2\): its \(p^3\)-divisibility was already known, and at \(a_s\) its true linear raw term vanishes, leaving an \(s^2\) factor. The new \(v\)-menu has subpower size, not an assumed integer zero.

Thus the earlier proofs can be run in the same colour with each independent \((c_i,k_i)\)-budget replaced by \(m^{4-3\gamma+o(1)}\). For \(\gamma\) close enough to one this rejects four-term progressions at any fixed \(\beta>1/2\), cubes with two equal directions at any fixed \(\beta>2/3\), and general three-cubes at any fixed \(\beta>3/4\), all **within** each remaining true colour cell. Formula (2) with a prescribed dependency costs \(m^{10-7\gamma+o(1)}\): it removes one \((m/s)^2\)-factor in the generic case, while a specified \(k_i\bmod p\) in the exceptional case now uses the joint \(p s^2\) fibre. This can trade off less colouring against the same \(\beta>3/4\) endpoint. None of these coloured conclusions forbids patterns whose vertices lie in different colours; the typical retained population per cell is only \(m/s\) and the quantitative slack and pattern supply must be checked separately.
