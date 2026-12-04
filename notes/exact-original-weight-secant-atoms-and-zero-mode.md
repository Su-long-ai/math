# Exact original-weight secant atoms and the principal zero-mode obstruction

**Branch:** `research/global-secant-code-pricing`  
**Date:** 2026-12-04  
**Status:** proved exact weighted secant/name atom bound with no dyadic
replacement.  This strengthens the pairwise code-pricing ledger but also
shows quantitatively why the remaining row-principal source cannot be paid
by more pair-label entropy.

Let (L=M^{o(1)}).  Work on one genuine fixed nonzero cubic level after the
already-paid vertical branch (d_E=d_F) is removed.  Keep every original
physical row and give it its actual positive atom (b_E>0).  Put
[
        B=sum_E b_E,qquad eta=max_E b_E.
]
For the scalar application,
[
        b_E={1over n^2N_{g(E)}} ,
]
but Sections 1--4 use only positivity.

For a nonvertical ordered pair define the exact moment secant
[
 s(E,F)={ho_E-ho_Fover d_E-d_F},
 qquad ho_E=Q_E/d_E .
]

The exact affine-line receiver already proved in
`original-true-moment-secant-projectors.md` says that, for fixed exact
rational (s) and fixed intercept (c), the physical line
[
                 ho=sd+c
]
contains at most (L) genuine rows.

## 1. One exact secant has weighted mass at most (Leta B)

Fix (s).  Partition the row set by the exact intercept
[
                 c_s(E)=ho_E-sd_E .
]
Write
[
 C_c={E:c_s(E)=c},qquad
 W_c=sum_{Ein C_c}b_E .
]
The exact line receiver gives
[
                 |C_c|le L,
]
hence
[
                 W_cle Leta.                                      	ag{1}
]

The full ordered pair mass of exact slope (s) is
[
 m(s)
 =sum_{substack{E
e F\s(E,F)=s}}b_Eb_F
 lesum_c W_c^2 .
]
Using (1),
[
 sum_cW_c^2
 le (max_cW_c)sum_cW_c
 le Leta B.
]
Therefore
[
 oxed{m(s)le Leta B.}                                            	ag{2}
]

No dyadic equalization, comparable-weight replacement, or unweighted
cardinality estimate occurs in (2).

The same bound holds for any retained physical subgraph (G): if
[
 m_G(s)
 =sum_{substack{(E,F)in G\s(E,F)=s}}b_Eb_F ,
]
then
[
 oxed{m_G(s)le Leta B.}                                          	ag{3}
]

## 2. Weighted support and entropy of any dense physical pair source

Let
[
 T_G=sum_{(E,F)in G}b_Eb_F
     =sum_s m_G(s).
]
Equation (3) implies that every set (mathcal S) of (K) exact slopes
carries at most
[
 oxed{sum_{sinmathcal S}m_G(s)
        le LKeta B.}                                                	ag{4}
]

Consequently the ordinary support satisfies
[
 oxed{
 |{s:m_G(s)>0}|
 ge {T_Gover Leta B}.
 }                                                                     	ag{5}
]

For the normalized slope law (p_s=m_G(s)/T_G),
[
 |p|_infty
 le {Leta Bover T_G},                                              	ag{6}
]
and
[
 sum_sp_s^2
 le |p|_inftysum_sp_s
 le {Leta Bover T_G}.                                              	ag{7}
]
Thus both min-entropy and Rényi-2 entropy obey
[
 oxed{
 H_infty(s),,H_2(s)
 ge
 log {T_Gover Leta B}.
 }                                                                     	ag{8}
]

On a full or constant-density weighted square,
[
 T_Gasymp B^2
]
(up to the separately paid diagonal), so
[
 oxed{
 |operatorname{supp}s|
 ge {Bover Leta},
 qquad
 H_infty,H_2
 ge log(B/eta)-O(log L).
 }                                                                     	ag{9}
]

The effective support (B/eta) is the correct original-weight analogue
of the unweighted roster size (U).

## 3. Genuine prime-name vectors have the same weighted atom scale

Use the unconditional true projective supplier with the fixed global
projection tuple ((lambda_1,ldots,lambda_J)), and let
[
                 {f q}(E,F)=(q_1,ldots,q_J)
]
be an actual attached name vector long enough for exact CRT recovery.

The existing decoder says
[
                 {f q}(E,F)Longrightarrow s(E,F)
]
exactly.  Therefore one fixed actual vector is contained in one exact slope
class and
[
 oxed{
 m_G({f q})le Leta B.
 }                                                                     	ag{10}
]

Conversely, if the reduced exact secant is (s=A/B_0), every actual slot
prime satisfies
[
                 q_jmid A+lambda_jB_0
e0,
]
so one exact slope has only (L) possible fixed-(J) actual vectors.
Hence the exact secant and genuine prime-name code have the same weighted
min/Rényi entropy up to (O(log L)).

This statement preserves the real prime names and their original projection
order; it does not replace them by anonymous signs or arbitrary moduli.

## 4. Specialization to the reciprocal-row scalar atoms

For the current scalar normalization
[
                 b_E={1over n^2N_{g(E)}},
]
the complete-projector checkpoint writes
[
                 B={A_tover n^2},
                 qquad
                 etale {1over n^2}.
]
Therefore
[
                 {Bovereta}ge A_t.                                	ag{11}
]

Any constant-density pair source on this exact level consequently satisfies
[
 oxed{
 |operatorname{supp}s|
 ge {A_tover L},
 }                                                                     	ag{12}
]
and the same lower bound, up to (L), holds for the number of occupied
actual prime-name vectors.

Thus the high-code-entropy statement is not an artefact of making all
physical rows equally heavy.  It holds with the genuine reciprocal-row
weights before dyadic replacement.

## 5. Quantitative zero-mode obstruction

The same calculation exposes why this now-closed entropy problem cannot
pay the surviving principal source.

Take the complete positive square with coefficients
[
                 a_E=b_E^{1/2}.
]
The unsigned pair kernel is rank one:
[
                 K_{f1}(E,F)=sqrt{b_Eb_F},
]
and therefore
[
                 |K_{f1}|=B.                                      	ag{13}
]

At the same time, (2) and (9) say that this maximal coherent square may be
spread over (B/(Leta)) distinct exact secants, with every individual
slope carrying only an (Leta/B) fraction of the total pair mass.

Hence the following two statements are simultaneously compatible:
[
 oxed{
 egin{aligned}
 &	ext{pair code has near-maximal weighted entropy},\
 &	ext{principal positive mode has norm }B.
 end{aligned}}
 	ag{14}
]

This is the exact weighted version of the principal-source guardrail.  No
improvement of a theorem that only controls the distribution of
[
                 (E,F)mapsto s(E,F)
]
can by itself reduce the coherent one-state square after all pair labels are
summed.

## 6. Integration with the complete-projector Haar upper

The complete-projector full-valuation theorem gives, with these same
original atoms, an auxiliary nontrivial mode satisfying
[
 |K_{oldsymbolchi}|
 le
 L_arepsilonsqrt{Beta}
 left({Bovereta}ight)^arepsilon.                               	ag{15}
]

Equations (13) and (15) differ by essentially the square root of the
effective support (B/eta).  Equation (9) shows that this is exactly the
amount of weighted secant entropy present in the positive square.

So the upper-side story is now internally sharp:

* high exact-secant/name entropy is real;
* complete-projector Haar pays that entropy at near-square-root operator
  scale;
* the positive zero mode remains coherent and can be larger by the square
  root of the effective support.

The remaining theorem must therefore act **before the principal one-state
square is formed**, or prove leakage of a fixed-power fraction into a
centered/nonprincipal physical observable.

## 7. Successor

The highest-value successor is no longer any version of a secant/name menu
bound.  After importing the current C01 owner reduction, a no-saving
principal strip has only two explicit one-state arithmetic forms:

1. an exact integer cubic-score core with (K^{1-o(1)}) size and
   (K^{o(1)}) doubling, equivalently (K^{3-o(1)}) exact score energy;
2. one popular native shift carrying fixed-power many distinct literal
   carries whose common-boundary word vectors align in one genuine physical
   word-label cell.

A successful continuation must pay one of those pre-square structures, or
show that either structure forces mass into the already-closed centered
operator.  Pairwise secant pricing is now exhausted.

**Global prime/secant code pricing upper: CLOSED.**  
**Unrestricted scalar eighth: OPEN at the one-state source arrow.**
