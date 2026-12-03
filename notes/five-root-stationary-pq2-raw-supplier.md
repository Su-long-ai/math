# Stationary cross-level cancellation supplies a genuine \(p q^2\) raw five-root modulus

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** positive supplier extracted from the existing common-depth-two stationary rectangle source.  It gives a real prime-square raw modulus on two same-scalar four-root blocks, with product depth \(p q^2=n^{1+a+2\beta}\).  This is still subcritical at arbitrarily small excess.  Scalar eighth remains OPEN.

The stationary-level rectangle theorem already contains more five-root
information than its six-root formulation makes explicit.  Its surviving
colours have polynomially many exact stationary levels.  By refining only
by the two **actual stationary roots** \(z_A,z_B\), one can choose two
different levels with the same exact \(z\)-pair.  Those roots then cancel
in characteristic zero, leaving two genuine four-root blocks at the same
nonzero scalar.

Each derived block carries two incompatible physical matchings:

* one modulo the original square modulus \(q^2\);
* one modulo the original own prime \(p\).

Thus the raw ordinary and quadratic defects vanish modulo the **genuine
composite**
\[
                         p q^2.
\]

No forecast at a single native prime is used.

## 1. Input from the stationary rectangle theorem

Use the notation of
\`notes/stationary-level-rectangles-with-a-new-square-contact.md\`.

One original exact common-depth-two hexagon is written as two stationary
triples
\[
\begin{aligned}
 A&=(z_A,u_A;\,v_A),\\
 B&=(z_B,u_B;\,v_B),\\
 W&=P(z_A)+P(u_A)-P(v_A)
   =P(z_B)+P(u_B)-P(v_B).                                  \tag{1}
\end{aligned}
\]

Its true \(q^2\)-matchings are
\[
 z_A\leftrightarrow z_B,\qquad
 u_A\leftrightarrow v_A,\qquad
 u_B\leftrightarrow v_B,                                   \tag{2}
\]
and its true \(p\)-matchings are
\[
 z_A\leftrightarrow v_A,\qquad
 z_B\leftrightarrow v_B,\qquad
 u_A\leftrightarrow u_B.                                   \tag{3}
\]

A surviving colour is
\[
 \mathcal C=(p,q,r,i,j,b',h_A,h_B).                         \tag{4}
\]
In particular, throughout one colour,

* \(z_A\) lies in the fixed \(q^2\)-cell \(r\) and \(p\)-row \(h_A\);
* \(z_B\) lies in the same \(q^2\)-cell \(r\) and \(p\)-row \(h_B\);
* \(u_A\) lies in the fixed \(q^2\)-cell \(j\) and \(p\)-row \(i\);
* \(v_A\) lies in that \(q^2\)-cell \(j\) and \(p\)-row \(h_A\);
* \(u_B\) lies in \(p\)-row \(i\);
* \(v_B\) lies in \(p\)-row \(h_B\);
* and the actual underlying third contact still satisfies
  \(u_B\equiv v_B\pmod{q^2}\), even though the colour stores only its
  coarse \(q\)-row.

Write
\[
                         N_{\mathcal C}
        =\sum_W N_{\mathcal C}(W).
\]
After the theorem's low-colour deletion,
\[
 \boxed{
 N_{\mathcal C}>n^\xi B_{\mathcal C},
 \qquad
 B_{\mathcal C}
   =M^{o(1)}m_{r,h_A}m_{r,h_B},
 }                                                           \tag{5}
\]
for one fixed \(\xi>0\) coming from the positive exponent margin.

## 2. Refining by the two actual stationary roots does not kill the level multiplicity

For fixed colour \(\mathcal C\), group its entries by the actual ordered
pair
\[
                         \zeta=(z_A,z_B).                   \tag{6}
\]
There are at most
\[
                         m_{r,h_A}m_{r,h_B}                 \tag{7}
\]
such pairs.

For one fixed \((\zeta,W)\), the exact opposite binary scores are fixed:
\[
\begin{aligned}
 P(u_A)-P(v_A)&=W-P(z_A),\\
 P(u_B)-P(v_B)&=W-P(z_B).
\end{aligned}
\]
Both are genuine nonzero binary scores on the retained six-distinct source.
The uniform binary score divisor bound therefore gives
\[
 \boxed{
 N_{\mathcal C}(\zeta,W)\le M^{o(1)}.
 }                                                           \tag{8}
\]

Let
\[
                         N_{\mathcal C}(\zeta)
       =\sum_W N_{\mathcal C}(\zeta,W).
\]
Cauchy in \(\zeta\) gives
\[
 \sum_\zeta N_{\mathcal C}(\zeta)^2
 \ge
 {N_{\mathcal C}^2\over m_{r,h_A}m_{r,h_B}}.                \tag{9}
\]
Using (5),
\[
 {N_{\mathcal C}^2\over m_{r,h_A}m_{r,h_B}}
 \ge
 n^{\xi-o(1)}N_{\mathcal C}.                                \tag{10}
\]

The contribution in (9) from pairs of entries at the **same exact level**
is only
\[
                         M^{o(1)}N_{\mathcal C}             \tag{11}
\]
by (8).  Taking the subpower losses smaller than \(\xi\), (10) dominates
(11).

Hence every surviving colour contributes
\[
 \boxed{
 \gg n^{\xi-o(1)}N_{\mathcal C}
 }                                                           \tag{12}
\]
ordered pairs of genuine entries which have

* the same actual \(z_A,z_B\);
* different exact levels \(W_1\ne W_2\).

Summing over the surviving colours preserves the same power amplification
relative to their retained positive source count.

This is stronger than merely choosing one popular stationary pair: the
whole refinement has a quantitative pair lower.

## 3. Exact cancellation produces two four-root blocks at one nonzero scalar

Take two entries of one fixed \((\mathcal C,\zeta)\) at
\[
                         W_1\ne W_2.
\]
Write their stationary triples as
\[
                         A_1,B_1,A_2,B_2.
\]
Because the actual stationary roots are identical across the two entries,
\[
                         z_{A_1}=z_{A_2}=z_A,
\qquad
                         z_{B_1}=z_{B_2}=z_B.               \tag{13}
\]

Subtract (1) between the two levels.  The stationary roots cancel **as
integers**, giving
\[
\begin{aligned}
 \Delta
 &= [P(u_{A_1})-P(v_{A_1})]
    -[P(u_{A_2})-P(v_{A_2})]\\
 &= [P(u_{B_1})-P(v_{B_1})]
    -[P(u_{B_2})-P(v_{B_2})]\\
 &=W_1-W_2\ne0.                                             \tag{14}
\end{aligned}
\]

Thus we obtain two actual four-root blocks at the same exact nonzero scalar:
\[
\begin{aligned}
 R_A&=(u_{A_1},v_{A_2};\,v_{A_1},u_{A_2}),\\
 R_B&=(u_{B_1},v_{B_2};\,v_{B_1},u_{B_2}).                  \tag{15}
\end{aligned}
\]
The displayed orientation gives scalar \(\Delta\) for both.

Possible cross-level endpoint repetitions are not silently declared absent;
§6 records their role.  On the four-distinct subbranch, (15) is exactly an
ordinary source/target pair for the five-root decoder.

## 4. Both derived blocks have a \(q^2\) perfect matching

Inside each original stationary triple, (2) gives
\[
                         u_{A_i}\equiv v_{A_i}\pmod{q^2},
\qquad
                         u_{B_i}\equiv v_{B_i}\pmod{q^2}.   \tag{16}
\]

Therefore in \(R_A\) the positive-to-negative matching modulo \(q^2\) is
\[
 u_{A_1}\leftrightarrow v_{A_1},
\qquad
 v_{A_2}\leftrightarrow u_{A_2}.                            \tag{17}
\]
Likewise in \(R_B\),
\[
 u_{B_1}\leftrightarrow v_{B_1},
\qquad
 v_{B_2}\leftrightarrow u_{B_2}.                            \tag{18}
\]

Hence both raw first two moments vanish modulo \(q^2\).

## 5. The same blocks have an independent \(p\) perfect matching

Because the two entries have the same colour, their \(p\)-rows are the
same:
\[
\begin{aligned}
 u_{A_1},u_{A_2},u_{B_1},u_{B_2}&\equiv i\pmod p,\\
 v_{A_1},v_{A_2}&\equiv h_A\pmod p,\\
 v_{B_1},v_{B_2}&\equiv h_B\pmod p.                        \tag{19}
\end{aligned}
\]

Thus for \(R_A\), modulo \(p\),
\[
 u_{A_1}\leftrightarrow u_{A_2},
\qquad
 v_{A_2}\leftrightarrow v_{A_1};                            \tag{20}
\]
and for \(R_B\),
\[
 u_{B_1}\leftrightarrow u_{B_2},
\qquad
 v_{B_2}\leftrightarrow v_{B_1}.                            \tag{21}
\]

The \(p\)-matching is incompatible with the \(q^2\)-matching unless the
block has a modular alias, but incompatibility is not needed for the raw
conclusion.

Since the prime bands are disjoint,
\[
                         (p,q)=1.
\]

## 6. Literal raw-moment supplier

For either block in (15), write
\[
\begin{aligned}
 H&=x_1+x_2-y_1-y_2,\\
 Q&=x_1^2+x_2^2-y_1^2-y_2^2.
\end{aligned}
\]
Every positive-to-negative perfect matching modulo a modulus kills both
signed moments.  Combining (17)--(21),
\[
 \boxed{
                         pq^2\mid H,
\qquad                    pq^2\mid Q.
 }                                                            \tag{22}
\]
The same matchings also imply
\[
 \boxed{
                         pq^2\mid\Delta.
 }                                                            \tag{23}
\]

Thus the stationary cross-level construction supplies a genuine
prime-square **raw two-moment measurement**:
\[
                         (H,Q)\equiv(0,0)\pmod{pq^2}.        \tag{24}
\]

This is stronger in modulus depth than the depth-one anchored CRT squares.
It is also different from a phase/Hensel digit: the factors in (22) divide
literal raw integer moments of the actual four roots.

### Repeated cross-level endpoints

If a derived block in (15) has a repeated root across the two levels, the
four-root five-root decoder is not applied to that block as if it were
private.  Such pairs remain a separate lower-dimensional branch.

The positive extraction above proves (12) before deleting these repetitions.
A complete scalar closure would still need either

* a localized upper showing cross-level repeated endpoints are negligible
  in the amplified stationary pair count; or
* a direct lower-dimensional payment for them at the same labels.

No such deletion is hidden in the raw supplier claim.  On the
four-distinct portion, however, (22) is unconditional.

## 7. Five-root price of the supplied modulus

The raw ordinary coordinate itself is measured modulo the full
prime-power product \(pq^2\).  Therefore, after fixing a source quartet
of exact scalar \(\Delta\) and one target root, the possible exact ordinary
defects lie in
\[
                         H\equiv0\pmod{pq^2},
\]
so there are
\[
 \boxed{
 M^{o(1)}
 \left(1+{M\over pq^2}\right)
 }                                                            \tag{25}
\]
target completions by the existing exact rooted triple-divisor argument.
The singular flags in the modular two-root decoder do not weaken this
statement because the **actual ordinary defect** \(H\) is directly
measured to prime-square depth.

At
\[
 P=n^a,\qquad Q=n^{1/2+\beta},\qquad M\asymp n^2,
\]
the genuine raw modulus is
\[
                         pq^2
             =n^{1+a+2\beta+o(1)}.                          \tag{26}
\]
Thus one five-root seed has lift width
\[
 \boxed{
                         n^{1-a-2\beta+o(1)}.
 }                                                            \tag{27}
\]

The common-depth-two source requires
\[
                         \varepsilon
        =\delta-a-2\beta>0.
\]
Hence
\[
                         a+2\beta<\delta<1,                 \tag{28}
\]
and (27) is still a fixed positive power for the arbitrarily small excess
regime.

So this is a real prime-square supplier, but not yet a terminal by itself.

## 8. Relation to earlier supplier interfaces

This positive structure sits between the previous candidates.

* The depth-one anchored CRT square has correct raw labels but much smaller
  modulus depth.
* The double-nearby-square terminal has \(q^2s^2>M\), but same-target
  coverage is open.
* The present stationary cancellation has **proved same-target coverage**
  for one square modulus and one independent own prime, but total depth is
  only \(pq^2<M\).
* The supersingular common-score supplier has a different measurement,
  \(qR_{\rm sc}\) on the unread positive score, of depth
  \(n^{1+\theta}\).

The new raw supplier therefore provides a concrete candidate for a
**hybrid** closure: combine its true \(pq^2\) raw measurement with a
genuinely independent same-slot score measurement on the same derived
four-root atoms.

## 9. Exact successor

The missing multiplicative depth is
\[
                         {M\over pq^2}
             =n^{1-a-2\beta+o(1)}.                          \tag{29}
\]

A successful successor can supply it in any of three ways:

1. retain an independent root-scale same-slot score prime on the same
   cross-level-cancelled blocks;
2. add a second physical square factor on the same target;
3. produce a new prefix-visible low-height selector whose modulus product
   with \(pq^2\) exceeds \(M\).

The first option is arithmetically the cheapest: one root-scale score prime
would make
\[
                         (pq^2)\cdot n>M
\]
with fixed-power room.  What is not yet proved is simultaneous positive
coverage of that extra score row through the stationary cancellation.

Thus the supplier frontier has moved from “find a prime-square measurement”
to the narrower problem:

\[
\boxed{
\text{preserve one independent same-slot score measurement through the
stationary same-\(z\) cross-level cancellation.}
}
\]
