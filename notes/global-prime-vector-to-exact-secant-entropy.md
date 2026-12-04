# Global prime-vector pricing reduces exactly to true secant pricing

This note works on the unchanged original positive eight-root stock of
[the true secant projector](original-true-moment-secant-projectors.md).
It keeps the two true quartets, exact nonzero cubic level (t), the original
row multiplicities/weights, the fixed projection order
(lambda_1,ldots,lambda_J), and the actual attached prime names.
No anonymous replacement prime and no reordered projection is introduced.

Write for two true rows
[
 d=a+v-b-u,qquad Q=a^2+v^2-b^2-u^2,qquad ho=Q/d
]
and similarly (d',Q',ho'). On the retained private stock (d,d'
e0).
Put
[
 D=Qd'-Q'd,qquad C_1=dd'(d-d').
]
Outside the already-paid (d=d') branch, the exact projective secant is
[
 s:=rac{D}{C_1}
   =rac{ho-ho'}{d-d'}.
]
The existing supplier gives distinct actual primes (q_j) with
[
 q_jmid D+lambda_jC_1
e0,qquad q_j
mid C_1.
]

## 1. Converse to the CRT decoder: one exact secant has only subpower many name vectors

Write (s=A/B) in lowest terms, (B>0). Since (s=D/C_1), there is an
integer (g
e0) with
[
 D=gA,qquad C_1=gB.
]
For every retained actual name (q_j), the condition (q_j
mid C_1)
implies (q_j
mid gB). Hence
[
 q_jmid g(A+lambda_jB),qquad q_j
mid g,
]
and therefore
[
                     q_jmid A+lambda_jB.                 	ag{1}
]
The integer in (1) is nonzero because the original mark explicitly requires
(D+lambda_jC_1
e0). Its height is polynomial in (M): the roots have
polynomial height, so (D,C_1), and therefore the reduced (A,B), do also.
Consequently a fixed (s) and fixed (lambda_j) admit only (M^{o(1)})
possible actual bank primes (q_j), by the divisor bound. For fixed (J),
[
 #{(q_1,ldots,q_J)	ext{ compatible with }s}le M^{o(1)}. 	ag{2}
]

The reverse direction is already supplied by the true projector: choosing
(J) so that the product of the actual primes exceeds the determinant
height makes the vector ((q_j)) recover (D/C_1=s) exactly by CRT.
Thus, on the same original records,
[
       	ext{actual prime-name vector}quadlongleftrightarrowquad
       	ext{exact secant }s
]
with (M^{o(1)}) ambiguity in either direction. In entropy language,
conditional on the fixed global label tuple and the original exact level,
[
 H(mathbf qmid s)=o(log M),qquad H(smidmathbf q)=o(log M).
]
This removes **prime-name entropy as a separate bottleneck**. Any remaining
global price is genuinely a price for the exact record-dependent secants.

## 2. Exact slope classes have a sharp per-roster capacity

Fix one true base row (R=(d,ho)) on an exact (t)-roster and one exact
secant (s). Every companion (R'=(d',ho')) with this secant lies on
the exact affine line
[
                  ho'=s,d'+(ho-sd).                    	ag{3}
]
The fixed exact receiver in the true-projector note applies to every
polynomial-height rational affine line and gives only (M^{o(1)}) true
private rows on (3). Therefore, if the roster has (U_t) actual row
occurrences (with the original divisor-attached multiplicities absorbed
in (L=M^{o(1)})), then for every exact secant
[
      m_t(s):=#{(R,R'):operatorname{sec}(R,R')=s}
      le L U_t.                                             	ag{4}
]
The same statement holds for the prime-vector classes, up to one further
subpower factor, by (2).

Consequently any prescribed exact-secants menu (mathcal S_t) carries
at most
[
                 L,U_t,|mathcal S_t|                     	ag{5}
]
original ordered records at level (t). Since the original row first
moment satisfies
[
                        sum_t U_tle n^4
]
up to the usual subpower divisor factor, every portion of the scalar stock
lying, for each (t), in a menu of at most (n) exact secants is globally
[
                        le L n^5.                           	ag{6}
]
More generally the lawful global budget is
[
                 Lsum_t U_t|mathcal S_t|.                 	ag{7}
]
No row weight, outer normalization, prime name, or projection-order factor
has been deleted in obtaining this ledger.

## 3. Obstruction: a rich square forces a large secant menu

The same estimate shows why a generic “prove the names come from a short
menu” continuation cannot close the wide hard bands. If a retained portion
at one exact level contains (T_t) ordered row pairs, then (4) forces
[
       |operatorname{supp}m_t|
          ge rac{T_t}{L U_t}.                             	ag{8}
]
For the full-square scale (T_tgg U_t^2/L),
[
       |operatorname{supp}m_t|gg U_t/L^2.                 	ag{9}
]
Thus on a broad roster (U_tasymp n^2), a positive corpus of square size
necessarily uses (n^{2-o(1)}) different true secants. A target menu of
(n^{1+o(1)}) slopes is not merely unproved there: it cannot carry the
full positive mass.

Equivalently,
[
 sum_s m_t(s)^2
 le (max_s m_t(s))sum_s m_t(s)
 le L U_t T_t,
]
so the collision/Renyi entropy of the exact secant variable is large on
any rich roster. By the two-way subpower equivalence in §1, the same is
true of the genuine prime-name vector. Independent name counting therefore
cannot be the missing fixed-power gain.

## 4. Canonical paid/diffuse split

At each exact (t), order exact secants by their actual weighted record
mass and put the (n) heaviest into (mathcal S_t^{m heavy}).
Equation (6) pays the union of all heavy classes globally at (Ln^5).
The only unpriced stock is therefore the **diffuse secant tail**
[
  s
otinmathcal S_t^{m heavy},
]
on which the true prime vectors are also diffuse by §1.

This is the strongest unconditional replacement for a global short
prime-menu theorem available from the present decoder. It gives a clean
handoff to an incidence/trace argument: future work should pay the diffuse
exact-secant population collectively, rather than disclose and count
adaptive prime names one record at a time.

## 5. What this does and does not prove

It proves a genuine global simplification:

* the actual prime-name vector has no independent entropy beyond the exact
  true secant, up to (M^{o(1)});
* every (n)-secant menu is already fifth-scale globally;
* any surviving fixed-power excess must be diffuse over more than (n)
  exact secants on the relevant hard levels.

It does **not** bound the diffuse tail by (Ln^5). A general thin
moment-plane point set can have essentially all pairwise secants distinct,
so the existing “every fixed low-degree curve is thin” theorem alone cannot
supply the missing upper bound. The next theorem must use a genuinely
higher-order incidence, a cross-prime closure, or a signed/operator transfer
that sees many exact secants at once.

**Main scalar eighth estimate remains OPEN.**
