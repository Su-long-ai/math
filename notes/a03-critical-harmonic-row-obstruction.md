# A03 — critical-height obstruction to a pointwise harmonic-row bound

Status: PROVED obstruction / replacement theorem.

The latest A03 row-Sidon reduction introduces the harmonic active-row quantity

H_p(t)=sum_{g:C_g(t)>0} 1/N_g,

where N_g is the size of the genuine first-prime score row and C_g(t)
counts exact row translations by the nonzero integer t in p Z.

The estimate H_p(t) << M^eta would be a convenient sufficient condition for
the remaining Kloosterman error. It is false even at the critical scales

p ~ n^2,  M ~ n^2,

under all of the following local conditions:

- P(A) mod p is globally injective;
- every exhibited record is a locally generic first-prime secant;
- the A01 determinant is nonzero;
- the exact gap-pair code (t,j,j') is injective across the family.

There are infinitely many examples with

H_p(t) >> n^(1/4).

The surviving defect is exactly the one already identified by A08: all
exhibited records have the same ordinary defect h_-=j-j'. Thus this does not
contradict the fully dispersed main high branch. It proves that any
harmonic-row saving must use broad ordinary-defect / shared-root information,
not row Sidonicity and exact gap-pair cleaning alone.

## 1. Use the full two-parameter Choudhry identity

For integers P,Q, Choudhry's four-cube identity is

P^3+Q^3 =
 {2(P+Q)r^2+4Qr+Q}^3
+{2(P+Q)r^2+4Qr-P+2Q}^3
+{-2(P+Q)r^2+(P-3Q)r+P}^3
+{-2(P+Q)r^2-(P+5Q)r+P-2Q}^3.

For r>=2, put

x=2(P+Q)r^2+4Qr+Q,
w=2(P+Q)r^2+4Qr-P+2Q,
y=2(P+Q)r^2-(P-3Q)r-P,
z=2(P+Q)r^2+(P+5Q)r-P+2Q.

All four are positive for positive P,Q, and

x^3-y^3-z^3+w^3=P^3+Q^3.                          (1)

The exact chord gaps are

j=x-y=(P+Q)(r+1),
j'=z-w=(P+Q)r,

so

h_-=j-j'=P+Q                                      (2)

is fixed, while the exact pair (j,j') determines r.

## 2. Put the fixed level on a critical-size prime

Take any sufficiently large prime p=1 mod 3. By the classical Eisenstein
norm representation, choose positive integers P,Q << sqrt(p) with

p=P^2-PQ+Q^2.                                     (3)

Then

P^3+Q^3=(P+Q)(P^2-PQ+Q^2),

hence the common exact level is

t=(P+Q)p.                                         (4)

Modulo p, put b=P/Q. Equation (3) gives b^2-b+1=0, so b has multiplicative
order six. Every root in the general (P,Q) family is Q times the
corresponding root in A08's Q=1, P=b family. Therefore all modular formulas
in notes/a08-quadratic-active-row-gap-injective-obstruction.md transfer
verbatim, up to nonzero powers of Q.

In particular:

- the common row residue g(r) is a nonzero polynomial of degree five;
- q,R,Delta_sec,Omega, and the exceptional-slope numerator are nonzero
  polynomials of bounded degree in r;
- root/cube collisions occur on only bounded-degree relations.

Thus only O(1) parameter residues are locally bad.

## 3. A short critical-height parameter interval

Let

B=floor(c p^(1/4))

for a fixed sufficiently small positive constant c, and use

2 <= r <= B+1.

Because P,Q << sqrt(p),

x,y,z,w << (P+Q)B^2+(P+Q)B+(P+Q) << p.           (5)

So the entire structured core already lies at physical height O(p).

The following finite-degree conflicts occur on this interval.

1. For fixed r, equality between a cube score from parameter r and one from
   parameter s gives a bounded-degree equation in s.
2. Equality g(r)=g(s) has degree at most five in s.
3. For fixed parameters r,s and chosen root slots i,j, the equation
   P(L_i(r))-P(L_j(s))=g(u) mod p has at most five choices of target
   parameter u, because g is degree five and nonconstant.

Here the L_i are the four quadratic root polynomials.

Consequently, among B candidate parameters there are only O(B) bad
two-vertex conflicts and O(B^2) bad three-vertex conflicts.

A standard random-sampling/deletion argument with sampling probability
asymp B^(-1/2) gives a subset R with

|R| >> B^(1/2) >> p^(1/8)                         (6)

such that simultaneously:

- all 4|R| root cube residues are distinct;
- all target rows g(r) are distinct;
- all records are locally generic;
- every exact (t,j,j') cell has multiplicity one;
- for each selected target row g(r0), any chord inside the structured core
  with score residue g(r0) uses roots from the single block r0.

There are at most 12 ordered nontrivial root pairs inside one four-root
block. Hence the structured core satisfies

N_{g(r)} <= 12.                                   (7)

The desired record itself shows

C_{g(r)}(t) >= 1.                                  (8)

## 4. Fill the input to n ~ sqrt(p) without touching the target rows

The structured core has only O(p^(1/8)) parameters, so by itself it is too
small to place p at the first-prime scale. We now add harmless roots.

Let C be the set of nonzero cubic residues in F_p. Since p=1 mod 3,

|C|=(p-1)/3.

Let S0 be the 4|R| core cube scores and let

G={g(r):r in R}.

Delete from C the core scores S0 and every value differing from a core score
by an element of +/-G. This removes only

O(|S0||G|)=O(p^(1/4))

values.

On the remaining cube scores make a graph, joining u,v whenever

u-v in +/-G.

Its maximum degree is at most 2|G|=O(p^(1/8)). A greedy independent set
therefore has size >> p^(7/8). Choose any

L ~ sqrt(p)

vertices from it. For each selected cube score choose one positive root
representative in {1,...,p}.

Call the resulting filler root set F. By construction:

- all cube scores on the full input are distinct;
- no filler--filler chord has score in G;
- no filler--core chord has score in G.

Therefore the target row populations are unchanged:

N_{g(r)} <= 12 in the full input.                  (9)

## 5. Critical scales and harmonic lower bound

Let A=A_core union F. Then

n=|A|=L+O(p^(1/8)) ~ sqrt(p),

while (5) and the filler construction give A subset [1,Cp] for an absolute
fixed C. Taking M=Cp,

p ~ n^2,  M ~ n^2.                                (10)

Because the cube scores are globally distinct, this is already an injective
first-prime root core.

Using (6), (8), and (9),

H_p(t)
 >= sum_{r in R} 1/N_{g(r)}
 >= |R|/12
 >> p^(1/8).

Since p ~ n^2,

H_p(t) >> n^(1/4).                                 (11)

Thus the pointwise subpower harmonic-row target is false at the exact
critical scales.

## 6. Why this still does not model the main high branch

The obstruction deliberately retains

h_-=P+Q

for every core record.

Main's heavy-level defect/resultant dispersion forces a genuine excess branch
to be broad in h_-. Hence this construction does not contradict the desired
scalar eighth theorem.

It does prove a sharper route-selection statement:

row Sidonicity, root-score injectivity, local generic first-prime geometry,
exact gap-pair near-injectivity, and critical height are still insufficient
to make H_p(t) subpower.

Any successful replacement must use at least one of:

1. broad ordinary-defect dispersion;
2. quantitative shared-root/common-neighbor reuse;
3. the signed cross-row phase before absolute values.

This matches A01's current dual-hyperbola blocker and explains why another
row-local estimate cannot close it.

## 7. Finite certificate

The regression uses

p=10009, P=48, Q=115,

for which

48^2-48*115+115^2=10009.

The thirteen parameters r=2,3,...,14 are all locally generic in the
regression and have distinct exact gap pairs and distinct target row
residues. Their core target-row multiplicities are between 2 and 4.

A deterministic greedy filler of 80 additional cube scores preserves all
thirteen target rows. The final certificate has

n=132, M=72800,

10009/n^2=0.5744..., M/n^2=4.1781...,

and

H_10009(t)=71/12=5.9166....

The finite fixture is only a regression of the exact mechanism; the
asymptotic obstruction is the selection argument above.
