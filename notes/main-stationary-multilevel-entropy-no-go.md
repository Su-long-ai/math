# Stationary multi-level amplification alone cannot close the five-root supplier

**Branch:** \`research/main-stationary-multilevel-entropy-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exponent/entropy no-go and exact successor. The stationary local terminal remains valid; unrestricted scalar eighth remains OPEN.

The current stationary supplier has now reached a clean local endpoint:

- the common-depth-two stationary rectangle source is already extracted **after**
  the regular-derivative deletion;
- repeated cross-level endpoints are five-root thin;
- every four-distinct regular derived \(A\)-block is five-root thin because the
  exact scalar plus the common \(q^2\)-cell recovers its exact ordinary defect.

A natural next attempt is to use the stationary theorem's fixed-\(s\)
multi-level amplification: one surviving colour contains \(n^\xi\)-many
distinct exact levels after refining by the true stationary pair, so perhaps
taking many levels at once could amplify the positive lower until the local
five-root terminal becomes globally decisive.

That route is normalization-insufficient by itself.

After the true stationary roots \((z_A,z_B)\) are fixed, **each new exact
level still has two genuinely free physical roots**.  Consequently the
ambient entropy grows like \(n^2\) per added level, while the positive
amplification grows only like \(n^\xi\) per level.  Since the stationary
margin has \(\xi<1\) (indeed \(\xi\) is chosen below the fixed excess
margin), no fixed number of additional levels can reverse that ledger, and
letting the fixed arity depend on the excess still asymptotically requires
\(\xi>2\).

Thus higher-order Cauchy on the existing stationary labels is not a hidden
closure.

---

## 1. Input from the stationary rectangle extraction

Use the current colour
\[
\mathcal C=(p,q,r,i,j,b',h_A,h_B)
\]
and write
\[
N_{\mathcal C}=\sum_WN_{\mathcal C}(W).
\]

The stationary theorem deletes low colours and retains
\[
\boxed{
N_{\mathcal C}>n^\xi B_{\mathcal C},
}
\tag{1}
\]
where
\[
B_{\mathcal C}
=
M^{o(1)}m_{r,h_A}m_{r,h_B}
\]
and \(\xi>0\) is one fixed exponent below the positive parameter margin.

Refine by the actual ordered stationary roots
\[
\zeta=(z_A,z_B).
\]

There are at most
\[
m_{r,h_A}m_{r,h_B}
\le M^{o(1)}B_{\mathcal C}
\tag{2}
\]
possible \(\zeta\)'s.

For fixed \((\mathcal C,\zeta,W)\), the original stationary theorem gives
\[
\boxed{
N_{\mathcal C}(\zeta,W)\le M^{o(1)}.
}
\tag{3}
\]

---

## 2. Fixed-\(s\) distinct-level lower

For a fixed integer \(s\ge2\), the same greedy deletion used in the source
theorem permits choosing \(s\) entries

- in one colour;
- with one common actual \(\zeta\);
- at pairwise distinct exact levels;
- with the required complete-chord nonrepetition.

Ignoring only subpower losses, convexity in \(\zeta\) gives
\[
\sum_{\zeta}
N_{\mathcal C}(\zeta)^s
\ge
\frac{N_{\mathcal C}^s}
     {(m_{r,h_A}m_{r,h_B})^{s-1}}.
\]

Using (1)--(2),
\[
\boxed{
\#\{\text{admissible ordered \(s\)-level selections in colour }\mathcal C\}
\ge
M^{-o(1)}
n^{(s-1)\xi}N_{\mathcal C}.
}
\tag{4}
\]

Summing surviving colours,
\[
\boxed{
\mathcal L_s
\ge
M^{-o(1)}
n^{(s-1)\xi}\mathcal H,
}
\tag{5}
\]
where the stationary positive source has
\[
\mathcal H
\gg
M^{-o(1)}
\frac{T}{nP Q^2}.
\tag{6}
\]

At
\[
T\ge n^{5+\delta},
\quad
P=n^a,
\quad
Q=n^{1/2+\beta},
\]
this is
\[
\boxed{
\mathcal L_s
\ge
n^{3+\delta-a-2\beta+(s-1)\xi-o(1)}.
}
\tag{7}
\]

---

## 3. Once \(\zeta\) is fixed, one level still needs two physical roots

Fix
\[
\zeta=(z_A,z_B)
\]
and consider one stationary entry
\[
A=(z_A,u_A;v_A),
\qquad
B=(z_B,u_B;v_B)
\]
at a common exact level \(W\).

Suppose \(u_A,u_B\) are exposed.

Equality of the two stationary levels gives
\[
P(v_A)-P(v_B)
=
P(z_A)+P(u_A)-P(z_B)-P(u_B).
\tag{8}
\]

On the retained six-distinct one-sign live sector, the right side is
nonzero whenever the two target negative roots are distinct in the
injective score chart; all zero/repetition alternatives belong to the
already-paid repeated/diagonal ledgers.

For a fixed nonzero right side, the uniform binary cubic-difference theorem
leaves only
\[
M^{o(1)}
\]
ordered physical pairs \((v_A,v_B)\).

Therefore
\[
\boxed{
(\zeta,u_A,u_B)
\Longrightarrow
M^{o(1)}
\text{ complete stationary entries}.
}
\tag{9}
\]

Conversely, the current stationary labels do **not** determine either
\(u_A\) or \(u_B\) from the other with subpower ambiguity.  They occupy
different physical columns and the stored \(q^2/p\) information does not
give an exact cross-column binary score before \(W\) is known.

Thus the current exact encoding has two free roots per level.

---

## 4. Ambient upper for \(s\)-level stars

Choose the common stationary pair
\[
(z_A,z_B)
\]
in at most \(n^2\) ways.

For each of the \(s\) levels choose
\[
(u_{A,\nu},u_{B,\nu})
\]
in at most \(n^2\) ways.

Equation (9) recovers the two opposite roots with only subpower
multiplicity.

Hence, even before using the colour restrictions,
\[
\boxed{
\mathcal L_s
\le
M^{o(1)}n^{2+2s}.
}
\tag{10}
\]

The colour and distinct-level conditions only decrease this upper.

This is also the correct warning for the local five-root terminal:
pairwise derived \(A/B\)-blocks do not reduce the two free roots of a new
stationary level to one free root unless an additional same-atom selector
is supplied.

---

## 5. Exponent comparison

Combine (7) and (10).  A contradiction from multi-level amplification
alone would require
\[
3+\delta-a-2\beta+(s-1)\xi
>
2+2s.
\]

Equivalently,
\[
\boxed{
(s-1)\xi
>
2s-1-\delta+a+2\beta.
}
\tag{11}
\]

As \(s\to\infty\), the right side has slope \(2\) in \(s\).  Therefore any
fixed-arity or arbitrarily-large-fixed-arity version of this strategy
requires
\[
\boxed{\xi>2.}
\tag{12}
\]

But the stationary extraction exponent \(\xi\) is chosen below the original
fixed excess margin; in particular
\[
0<\xi<1.
\]

Thus (11) cannot hold for large \(s\), and no small \(s\) can alter the
structural slope mismatch.

---

## 6. Why the local five-root terminal does not change this ledger

For two levels, the derived blocks
\[
R_A=(u_{A_1},v_{A_2};v_{A_1},u_{A_2}),
\]
\[
R_B=(u_{B_1},v_{B_2};v_{B_1},u_{B_2})
\]
have the same nonzero scalar.

Every derivative-regular \(R_A\) is locally five-root thin, and repeated
target endpoints are separately five-root thin.

However, applying that terminal needs one complete source quartet.  For a
new level, the source \(R_B\) itself contains the two new \(B\)-column
roots.  The terminal therefore does not convert a new level from two free
roots to zero or one free root globally.

This is precisely the distinction between

\[
\boxed{
\text{local completion multiplicity}
}
\]
and
\[
\boxed{
\text{global entropy of the source quartet}.
}
\]

No contradiction with the valid local terminal is present.

---

## 7. Exact successor: remove one root of entropy per level

The stationary route becomes globally competitive if an additional
prefix-visible same-atom measurement makes one of the following true:

### A. One-root per level encoding
\[
(\zeta,u_{A,\nu})
\Longrightarrow
M^{o(1)}
\text{ complete level \(\nu\)}.
\tag{13}
\]

Then the ambient \(s\)-star upper becomes
\[
M^{o(1)}n^{2+s},
\]
and sufficiently large fixed \(s\) can compete with the positive
\(n^{(s-1)\xi}\) amplification whenever \(\xi>1\); still too strong for
the current tiny excess, but one full exponent has been removed.

### B. Fractional saving per level
More generally, if the new selector gives
\[
n^{2-\theta+o(1)}
\]
possible physical level states after \(\zeta\) is fixed, then high-arity
amplification compares slopes
\[
\xi
\quad\text{versus}\quad
2-\theta.
\]
A closure requires
\[
\boxed{\theta>2-\xi.}
\tag{14}
\]

### C. Cross-level global correlation
Avoid per-level encoding entirely and prove that the \(s\) level states lie
on one fixed-dimensional exact algebraic/incidence carrier whose total
population grows submultiplicatively with \(s\).

This is the only route by which high-order stationary Cauchy can beat the
two-free-root entropy without an almost-complete per-level decoder.

---

## 8. Routing rule

Do not spend another round merely increasing the number of stationary
levels.

The current stationary branch already has:

- genuine \(pq^2\) provenance;
- regular same-slot typing;
- exact-\(H\) scalar recovery on the regular \(q^2\) block;
- repeated-endpoint terminals;
- arbitrary fixed-arity level amplification.

What it lacks is **cross-column entropy reduction**, not Cauchy order.

A highest-value supplier successor must therefore add one physical
measurement coupling \(u_A\) and \(u_B\), or couple multiple levels through
a common resultant/score carrier.

**Main scalar theorem remains OPEN.**
