# A same-index pooled Schatten upper on original prime-coloured scalar rectangles

**Unrestricted scalar theorem OPEN.** This is an upper on the actual prime-pooled stock with one common high Mellin index, not its disjoint p-indexed-gauge version. It admits both the literal factorizable integer \({\cal A}_\sigma\) and the unshifted recut \({\cal A}'\) after the corresponding global exact decoder cuts. It still does not beat the natural sparse row scale.

## 1. What is left fixed

Use an actual crossed score layer \(C\), with the old exact upper score \(G(E)\) of each physical row. The two shores are physical subsets of the same prior dyad: at most \(O(U)\) rows per layer, original weights comparable to \(w_0\) there, and original mass \(m_C\asymp w_0U\) before the final retention. Put \(T_0=\sum_Cm_C^2\). A fixed exact upper score within one \(C\) layer has \(O(L)\) actual rows, because the two true nonzero chord scores are known. Here \(L=M^{o(1)}\) at polynomial height \(M\le n^{C_0}\).

Every retained actual edge \((E,F)\) has been assigned **exactly one** genuine old prime \(p=p(E,F)\in[P,2P]\), \(n^{c_0}\le P\le U\), with
\[
                    p\mid G(E)-G(F),\qquad G(E)-G(F)\ne0 .
\]
One may first mark multiple primes, but uniqueness is required **before** forming the matrix below. For each participating row and each colour \(p\), the true old \(C,G\bmod p\) bin has at most \(R\) physical rows. The usual sparse bank gives \(R=\mathscr L U/P\); for the sharp scale below suppose \(R^2\le L U\). Both the physical bins and a possibly coupled edge mask are fixed before selecting any new Fourier index.

Use a nonzero **exact** numerical word \(A(E,F)\) of bounded polynomial height, a unit at the assigned \(p\). Its height bound is denoted \(H\), not to be confused with the additive chart. Ordinary examples are \(A={\cal A}_\sigma\) from the [true factorizable high-Mellin supplier](https://github.com/Su-long-ai/math/blob/5aca20fdb7de30892337055b95da37dcbcaf6382/notes/support-original-factorizable-gap-scalar-high-mellin-supplier.md), or the [unshifted recut scalar \({\cal A}'\)](https://github.com/Su-long-ai/math/blob/185b7a2132d3c982b67d0bba6f19a95290c0e237/notes/support-original-superlinear-unshifted-centered-mode.md). A fixed arbitrary original additive frequency at each marked prime may be absorbed into any complex entry factor \(B(E,F)\) of absolute value at most one. The proof allows \(B\) to be coupled and prime-dependent, but not to depend on the new common indices.

For each \(p\), identify its characters modulo \(p^d\) using a fixed primitive root and exponent \(b\). The common \(b\) is one integer in a sufficiently large polynomial interval, not an independently chosen character per prime. Set
\[
 M_{C,b}(E,F)=
 \sqrt{w(E)w(F)}\,B(E,F)\chi_{p(E,F)^d,b}(A(E,F))
\]
on the already assigned live edge (zero elsewhere). We bound in Haar-style finite-interval \(L^4\) the sum over \(C\) of its bilinear supremum with **one common source gauge and one common target gauge at that \(b\)**, both of modulus at most one. They may vary with the true \(C\) and with the indices, but not with the opposite row or the assigned prime of an individual edge.

For the single-index bounds require that every entered \(A\) have nontrivial principal-unit part at its assigned prime. If \(A\) has a global \(O(L)\) exact codegree over the screened true octuples, this deletion costs at most \(O(LP^2)\) across the entire bank: at a fixed \(p\) and \(p^d>2H\), at most \(p-1\) exact signed integers in range can fall in the Teichmüller subgroup. Summing over the real primes, then using the exact receiver, gives the claim, with both signs included. This is \(O(Ln^4)\) when \(P\le U\le Ln^2\). On an actual bank-pooled thick excess stock of weight \(\gg T_0/n^{o(1)}\), this is even power-small compared with its sparse scale \(W/\sqrt U\). For the recut \({\cal A}'\), the global codegree requires the **two recut** zero-midpoint-norm exceptions to have been charged globally first; the original unary norm charge alone does not do that job. For \({\cal A}_\sigma\) the two original row norms suffice.

## 2. One common Mellin index: the weak and strong bounds

With \(p^d>2H\) for the real integer words, the weak bound is
\[
               \|S\|_4\ll L T_0(R/U)^{1/4}.
\tag{1}
\]
Under the global exact \(O(L)\) codegree (or just that codegree within each individual \(C\) for the upper once the wild-trivial deletion has already been made), the sharper bound is
\[
               \boxed{\ \|S\|_4\ll L T_0/U^{1/4}\ }.          \tag{2}
\]
A fixed shallow additive factor may be retained throughout, and its label need not itself be nonzero. Neither line changes the outer true sample. The following proof also works for a reduced polynomial-height rational word whose numerator and denominator are units at the mark, with \(p^d>2H^2\) for its rational height bound \(H\), so different exact rational labels reduce differently.

For audit, expand the fourth Schatten trace. Write its four edge positions as
\[
              (E,F)^+,\quad (E',F')^+,\quad
              (E,F')^-,\quad (E',F)^-.
\tag{3}
\]
Averaging \(b\) modulo the least common multiple of the at most four character periods is enough for each term. As distinct odd primes \(p,q\) belong to the same dyadic range, \(p\nmid q-1\): \(q-1<2p\), and \(q-1=p\) is impossible by parity. Hence the \(p\)-Sylow of the character period \(p^{d-1}(p-1)\) is independent of the periods of all **other** colours in (3). If a colour occurs once, its genuine nontrivial wild part makes the term average to zero. This is where the wild-trivial deletion is used. It needs no joint independence among the tame parts. A polynomial integer interval in \(b\), much larger than the maximal product of four periods and a fixed high polynomial in \(n\), differs from these termwise uniform means by a negligible summed error. In particular this uses no simultaneous CRT over the whole bank.

The remaining placements have at most two colours. Count their actual surviving ordered walks at a fixed \(C\):
* **One colour.** Expose actual \((E,F)\) once; its \(p\) is uniquely determined. Both other vertices must be in this old native bin, so there are \(O(U^2R^2)\) walks even without a Mellin equality. When the word is factorizable with a literal bilinear \(P_\sigma\), the usual exact Plücker parallel-direction test can further refine this case, but it is not needed at pooled scale. This is why the argument also accepts the recut non-factorizable \({\cal A}'\).
* **Two adjacent pairs of colours.** If the repeated colours run along the two rows, then \(pq\mid G(F)-G(F')\). For each true target pair of different exact scores, at most boundedly many choices of \(p,q\) follow by nonzero polynomial-height divisors in this bank, and each source now has an original native bin of size at most \(R\). The contribution is \(O(U^2R^2)\). A target pair of equal exact scores has \(O(LU)\) choices; its two actual source vertices have at most \(O(U^2)\) choices, without any new prime-multiplicity factor since edges already have unique marks. This costs \(O(LU^3)\). If colours run along the columns, exchange the shores.
* **Two opposite pairs of colours.** The crude bound is \(O(U^3R)\): expose \(E,F,F'\); their marked edges to \(E\) determine both primes, and \(E'\) must be in a specified actual bin for at least one of them. For the sharper estimate use the private wild factor of the \(p\)-character. When the two positive corners are colour \(p\), the term can survive only if
\[
         \pi_p(A(E,F)A(E',F'))=1,                             \tag{4}
\]
where \(\pi_p\) is the principal-unit projection modulo \(p^d\). Similarly if \(p\) is on both negative corners. Given the first actual edge, the opposite scalar is in a **fixed Teichmüller coset**, at most \(p-1\) residues. At the stated height, it has at most \(p-1\) exact signed integer values, and each is decoded to at most \(O(L)\) actual original octuples. Thus at most \(O(LU^2P)\le O(LU^3)\) walks survive. These are counts of true opposite edges determined within the original graph, not independently guessed prime names.

If a sharper count just for the last subclass is useful, hold a fixed integer \(h_0\ge2\) and raise the conductor so \(p^d>2H^{h_0}\) (or \(2H^{2h_0}\) for rationals). The \(h_0\)-fold products of distinct possible exact opposite values all lie in one Teichmüller coset and are injective as exact product values into its at most \(p-1\) residues. For integers each product has \(L\) divisor-many representations, giving at most \(L p^{1/h_0}\) candidate opposite labels. This gives \(O(LU^2P^{1/h_0})\) opposing walks. The stronger height is **not needed** for (2). For rationals the basic coset size, not this optional integer divisor refinement, suffices.

Thus the fourth trace is bounded by \(O(L w_0^4 U^3R)\) or \(O(Lw_0^4U^3)\), respectively, using \(R^2\le LU\). For each layer its two-sided gauge supremum is at most \(m_C\|M_{C,b}\|_{\rm op}\), and \(\|M\|_{\rm op}\le\|M\|_{S_4}\). Minkowski and \(m_C\asymp w_0 U\) give (1)–(2). No arbitrary per-p choice of a source gauge is used in that supremum.

## 3. A separate explicit score index, which can avoid the Teichmüller decoder requirement

For comparison, add *one common actual integer parameter* \(c\) and test
\[
                e_p(c G(F))\,\chi_{p^d,b}(A(E,F))
\tag{5}
\]
times the same old entry phase. Require that the old \(G\bmod p\) be a unit on all retained edges. This is an additional observable, not a conditional truncation of the one-index result; it depends on the actual assigned prime. Within each original \(p\)-bin and fixed source, \(G(F)\equiv G(E)\pmod p\), so it is a known constant phase on that real conditional target sum. In particular it does not change the local sparse lower, and in a pooled lower its additional phase can be accounted for by the same singleton cancellation. No source- or target-dependent choice of \(c\) is used.

Now the common \(c\)-average kills any singleton prime even with wild-trivial scalars, since the true old unit score is nonzero at that prime. In opposite-colour (3), both entries at one prime have the same sign, and the \(c\)-average forces
\[
                              pq\mid G(F)+G(F').
\]
A nonzero exact sum pins boundedly many prime pairs using these two physical target rows, then the two source bins cost \(R^2\). A zero exact sum has at most \(O(LU)\) true target pairs using the fixed \(-G\) binary score fibre; the other shores cost \(O(U^2)\) and marks are already unique. All other colour placements use the same count as in §2. This yields the sharper (2) for the explicitly score-augmented family, even without a global scalar decoder or Mellin averaging in \(b\). The \(c\) law needs only polynomial-length interval averaging over at most four primes. One must not claim this opposing-colour cancellation for the **unaugmented** weak family without the separately proved Mellin wild argument (4).

The [real two-prime regression](https://github.com/Su-long-ai/math/blob/9a7484b8cefd95e0f3997e58b92b6d7924b8a22d/experiments/check_original_pooled_mellin_opposite_color.mjs) constructs four genuine live old edges at exact \(C=110\), assigned in opposite corners to primes 29 and 31. Both positive and negative exact scalar values occur. The optional \(c\)-test detects the actual score sum \(110\); the high common \(b\) instead has explicitly nontrivial wild exponent \(96998/377580\) on this fixture. It also checks overheight signed principal-unit classes. None of these fixtures purports to generate asymptotic excess.

## 4. Scope of the matched upper

The moments above are for each raw full character family, before per-prime deletion of nonprimitive or low tame sample modes. A lower may subsequently omit those phase contributions by their small **averaged actual weight** and choose from a compatible good parameter set; one should not reapply private Sylow orthogonality directly to character terms already multiplied by active indicators. The same caution applies to singleton cancellation after filtering \(c\bmod p\).

On a genuinely pooled old bank with weight \(W\gg T_0/n^{o(1)}\), (2) is an excess-scale improvement relative to the raw count. Its size is still \(W/U^{1/4+o(1)}\) as an upper scale, whereas the actual common-source sparse lower is at scale \(W/\sqrt U\) up to subpower factors (or the true physical row \(\ell^2\) sum). The no-dilution pooled lower and this pooled upper do not form a contradiction. In particular an unrestricted two-sided gauge upper cannot go below the natural sparse \(\ell^2\) row scale: independent random column signs followed by source alignment already achieve that order for every unit-edge matrix. The needed extra statement is a native signal exceeding this RMS floor, a stronger specific-gauge cancellation/comparison, or a global positive counting mechanism. The unrestricted scalar theorem remains open.
