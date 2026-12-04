# Transfer true secant entropy to a rational quadratic-Haar observable

Date: 2026-12-04.  This is the first genuinely **payable entropy** output of the multi-prime line.  It combines the exact secant fibre bound from
`support-hard-roster-forces-large-secant-code-entropy.md`
with the uniform rational two-torsion point bound already used in
`original-four-recut-private-divisor-packet.md`.

The result is an upper/cancellation interface.  It does **not** manufacture an original positive-to-signed lower; that remains a separate bridge.

## 1. A three-shift squareclass has subpower exact-secant fibres

Fix three pairwise distinct integer labels
[
                    lambda_1,lambda_2,lambda_3
]
of polynomial height; they may be chosen from the global label tuple already used by the unconditional true secant CRT supplier.  For a rational secant (s
otin{-lambda_1,-lambda_2,-lambda_3}), define
[
 Xi(s)=
 left[(s+lambda_1)(s+lambda_2)(s+lambda_3)ight]
       inmathbb Q^	imes/mathbb Q^{	imes2}.                         	ag{1}
]

**Lemma.** Uniformly for every actually occurring squareclass (Delta), the number of polynomial-height rational (s) with
[
                              Xi(s)=Delta                              	ag{2}
]
is (M^{o(1)}).

**Proof.** Choose the signed squarefree integer representative (D
e0) of (Delta).  An actual solution of (2) gives a rational (Y) on
[
             Y^2
              =D(X+lambda_1)(X+lambda_2)(X+lambda_3),                	ag{3}
]
after multiplying the rational square root by (D) if necessary.  This is a smooth elliptic curve because the three labels are distinct.  It has three visible rational nonzero 2-torsion points
[
                         (-lambda_i,0).
]
The realized (D) has polynomial height: it is the squarefree representative of a rational number whose numerator and denominator have polynomial height at an actual polynomial-height (s).

The uniform theorem of Naccarato already invoked in
`original-four-recut-private-divisor-packet.md`
bounds rational points of naive height at most (B) on an elliptic curve with nonzero rational 2-torsion by
[
                         B^{O(1/loglog B)}
]
once (B) is a sufficiently large fixed power of the model height.  Take (B=M^{C_*}) with (C_*) larger than both the actual secant-height exponent and the fixed theorem threshold for the polynomial-height model (3).  The resulting number of rational points, hence of (X=s), is (M^{o(1)}), uniformly in the realized squareclass.  QED.

The three excluded exact slopes form a fixed menu and carry at most (M^{o(1)}U) physical pairs on a roster of size (U), by the exact affine-line receiver, so they are harmless on a hard dense branch.

This argument uses the **exact rational secant**, not a finite-field surrogate.  It requires only the squareclass, not the prime-name vector.

## 2. Squareclass atoms inherit the hard-roster entropy

Fix a genuine roster (mathcal R_t) of (U) true rows and any marked ordered-pair graph (G) on it, with (E_*=e(G)).  For one exact secant slope (s), the previous note gives
[
                               e_G(s)le LU.                             	ag{4}
]
By §1, one squareclass (Delta) in (1) contains at most (L) exact slopes.  Therefore
[
 oxed{qquad
      e_G(Delta)le L U,qquad
      max_Delta {e_G(Delta)over E_*}
             le {LUover E_*}.
 qquad}                                                                	ag{5}
]
As usual (L=M^{o(1)}) is enlarged between displays.

Consequently, if (p_Delta=e_G(Delta)/E_*),
[
             sum_Delta p_Delta^2
                le {LUover E_*}.                                     	ag{6}
]
On a dense hard marked corpus (E_*ge U^2/L),
[
 oxed{qquad
      |p_Delta|_infty, sum_Delta p_Delta^2
             le {Lover U}.
 qquad}                                                                	ag{7}
]
Thus the three-shift squareclass keeps the full (log U-O(log L)) min-/Rényi-2 entropy of the exact secant code.

This is precisely the kind of coarsening that was missing from arbitrary prime-name vectors: the fibre is subpower for an arithmetic reason, not because decoding was confused with menu size.

## 3. Rational quadratic Haar pays this entropy

Let (chi) be a random quadratic character of the rational squareclass group: assign independent uniform signs to (-1) and to each rational prime and extend multiplicatively modulo squares.  For nonnegative or complex edge coefficients (a_e), define
[
             mathcal S_chi
                =sum_{ein G}a_e,
                    chi!left(
                      prod_{i=1}^3(s_e+lambda_i)ight).              	ag{8}
]
Orthogonality of independent rational prime signs gives the **exact** identity
[
 mathbb E_chi |mathcal S_chi|^2
   =sum_Delta
      left|sum_{substack{ein G\Xi(s_e)=Delta}}a_eight|^2.       	ag{9}
]

For unit coefficients this is at most
[
                         L U E_*.                                      	ag{10}
]
For a standard comparable-weight dyad, the identical argument with the maximum atom weight absorbed in (L) gives
[
 {mathbb E_chi|mathcal S_chi|^2over
       (sum_e |a_e|)^2}
       le L,{Uover E_*}.                                             	ag{11}
]
Hence on (E_*ge U^2/L),
[
 oxed{qquad
   left(
    {mathbb E_chi|mathcal S_chi|^2}
         {(sum_e|a_e|)^2}
   ight)^{1/2}
       le L,U^{-1/2}.
 qquad}                                                                	ag{12}
]
In particular at least one rational quadratic Haar character gives this (U^{-1/2+o(1)}) signed correlation saving.  No prime-bank cardinality is paid.

## 4. Physical provenance relative to the true CRT marks

If the three (lambda_i)'s are selected from the current unconditional secant tuple, the actual named prime in slot (i) obeys
[
                   q_imid h+lambda_i z,qquad q_i
mid z
]
for (s=h/z) reduced.  Thus (q_i) is a genuine numerator prime of the corresponding rational factor (s+lambda_i).  The observable (1) therefore uses the same three true projection directions and the same exact secant; it does not swap in anonymous residue data.

However no odd-valuation assertion about the individual (q_i)'s is needed for the Haar upper.  The random rational character reads the **complete exact rational factorization** of (1), just as in the repository's existing rational-Haar packet arguments.  This distinction avoids an invalid attempt to declare a named divisor automatically visible in the squareclass.

## 5. What is now reduced

The multi-prime entropy problem has a clean handoff:

- short exact secant / prime-vector menus are impossible on the dense hard branch;
- the exact code has (U^{1-o(1)}) effective entropy;
- a three-shift squareclass observable preserves that entropy with subpower fibres;
- rational quadratic Haar converts it into a genuine (U^{-1/2+o(1)}) signed upper with the actual dyadic edge weights.

What is **still not proved** is that the original positive scalar excess supplies a comparable lower for this particular Haar observable, or that the already existing signed B09/checkerboard trace can be rewritten as a bounded combination of these three-shift secant characters.  Artificially inserting the random signs into the positive count would not be legitimate.

This is therefore a strong spectral/signed interface for the separate positive-to-signed transfer line, not the scalar theorem itself.  The unrestricted scalar eighth remains OPEN.


## 6. One single Haar character works globally across all exact levels

The roster statement can be summed before choosing the rational character.  Let U_t be the number of retained physical rows at exact level t.  Physical provenance gives

\[
                  \sum_t U_t \le n^4
\]

before the usual subpower tag multiplicity.  For one exact secant s, Section 2 applied separately at every t gives

\[
                  \sum_t e_t(s) \le L\sum_t U_t \le L n^4.             \tag{13}
\]

A fixed squareclass Delta of Xi contains only L exact secants by Section 1.  Enlarging L,

\[
                  \boxed{\sum_t e_t(\Delta)\le L n^4.}                 \tag{14}
\]

This estimate is for the same exact rational observable at every level; no level-dependent character is selected.

Let G_all be any retained physical marked corpus across all t, of total edge mass E_all in the unweighted count.  For the same single random rational quadratic character chi, put

\[
  S_\chi^{\rm all}
   =\sum_{e\in G_{\rm all}} a_e\,
       \chi\!\left(\prod_{i=1}^3(s_e+\lambda_i)\right).
\]

The exact rational-Haar orthogonality groups all cross-level terms by the same squareclass.  With unit coefficients, or with arbitrary static vertex/edge phases of modulus at most one,

\[
 \mathbb E_\chi |S_\chi^{\rm all}|^2
   \le L n^4 E_{\rm all}.                                               \tag{15}
\]

For the original comparable-weight dyads the same bound holds after the standard subpower weight-comparability loss.  Thus

\[
 \boxed{
 \left(
   {\mathbb E_\chi |S_\chi^{\rm all}|^2\over
        (\sum_e |a_e|)^2}
 \right)^{1/2}
   \le L\sqrt{\,n^4/E_{\rm all}\,}.
 }                                                                      \tag{16}
\]

In particular, if the unconditional secant supplier retains
\(E_{\rm all}\ge T/L\) from a hypothetical scalar excess
\(T\ge n^{5+\delta-o(1)}\), then one **single global** rational quadratic Haar character satisfies

\[
 \boxed{
   {|S_\chi^{\rm all}|\over \sum_e|a_e|}
      \le n^{-(1+\delta)/2+o(1)}.
 }                                                                      \tag{17}
\]

The estimate is stable under arbitrary static row/column gauges because they only alter the phases inside each squareclass atom; absolute atom mass still bounds every grouped sum in (9).  It is therefore stronger than choosing a different good character independently on each t-roster.

Equation (17) is an upper only.  A contradiction still requires the positive/signed synthesis to show that the actual scalar excess forces nonnegligible correlation with this same three-shift rational-Haar observable (or with a bounded combination of such observables).  That is now the precise remaining transfer interface.
